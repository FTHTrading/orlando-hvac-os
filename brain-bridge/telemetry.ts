import crypto from 'node:crypto';
import { getAdminOverviewSnapshot } from '@/lib/db/repository';

export type BrainNodeStatus = 'ONLINE' | 'DEGRADED' | 'AWAITING_APPROVAL' | 'OFFLINE';

export interface BrainTelemetryPayload {
  nodeId: 'orlando-hvac-os';
  cluster: 'storefront';
  agentOwner: 'Hobbs';
  status: BrainNodeStatus;
  metrics: {
    latencyMs: number;
    activeTasks: number;
    pendingApprovals: number;
    chainId: null;
    x402Calls24h: number;
    diagnosticsLogged: number;
    refrigerantLogsCount: number;
    verifiedRecordsCount: number;
  };
  lastProofHash: string | null;
  erc8004: {
    agentId: string;
    proofScheme: 'unydna-v2';
  };
  storageMode: 'postgres' | 'local-file';
  sandboxActive: boolean;
  observedAt: string;
}

export async function collectBrainTelemetry(): Promise<BrainTelemetryPayload> {
  const startedAt = performance.now();
  const snapshot = await getAdminOverviewSnapshot();
  const latencyMs = Math.max(1, Math.round(performance.now() - startedAt));

  const activeTasks = snapshot.jobs.filter((j) => j.status !== 'completed').length;
  const pendingApprovals = snapshot.approvals.filter((a) => a.status === 'pending').length;

  let status: BrainNodeStatus = 'ONLINE';
  if (!snapshot.storageDiagnostics.provenanceIntegrity.valid) {
    status = 'DEGRADED';
  } else if (pendingApprovals > 0) {
    status = 'AWAITING_APPROVAL';
  }

  // Compute deterministic SHA-512 unydna-v2 proof digest only from real recorded state (null when empty)
  let lastProofHash: string | null = null;
  if (snapshot.sealsCount > 0) {
    const latestJob = snapshot.jobs[0]?.id ?? null;
    const latestDiag = snapshot.diagnostics[0]?.verifiedRecordCode ?? null;
    const preimage = JSON.stringify({
      nodeId: 'orlando-hvac-os',
      sealsCount: snapshot.sealsCount,
      latestJob,
      latestDiag,
      storageMode: snapshot.storageDiagnostics.storageMode,
    });
    lastProofHash = crypto.createHash('sha512').update(preimage, 'utf8').digest('hex');
  }

  return {
    nodeId: 'orlando-hvac-os',
    cluster: 'storefront',
    agentOwner: 'Hobbs',
    status,
    metrics: {
      latencyMs,
      activeTasks,
      pendingApprovals,
      chainId: null,
      x402Calls24h: 0,
      diagnosticsLogged: snapshot.diagnostics.length,
      refrigerantLogsCount: snapshot.refrigerantLogs.length,
      verifiedRecordsCount: snapshot.sealsCount,
    },
    lastProofHash,
    erc8004: {
      agentId: 'unykorn:agent:hobbs:orlando-hvac-os',
      proofScheme: 'unydna-v2',
    },
    storageMode: snapshot.storageDiagnostics.storageMode,
    sandboxActive: snapshot.sandboxActive,
    observedAt: new Date().toISOString(),
  };
}

export interface HeartbeatController {
  stop: () => void;
  getConnectionState: () => 'CONNECTING' | 'CONNECTED' | 'OFFLINE';
}

export function startHeartbeatEmitter(opts?: {
  wsUrl?: string;
  intervalMs?: number;
  onStatusChange?: (state: 'CONNECTING' | 'CONNECTED' | 'OFFLINE', detail?: string) => void;
}): HeartbeatController {
  const wsUrl = opts?.wsUrl || process.env.BRAIN_WS_URL || 'ws://127.0.0.1:4410/ws/nodes';
  const intervalMs = opts?.intervalMs ?? 5000;

  let stopped = false;
  let state: 'CONNECTING' | 'CONNECTED' | 'OFFLINE' = 'CONNECTING';
  let socket: WebSocket | null = null;
  let timer: ReturnType<typeof setInterval> | null = null;
  let reconnectTimer: ReturnType<typeof setTimeout> | null = null;

  const setState = (next: 'CONNECTING' | 'CONNECTED' | 'OFFLINE', detail?: string) => {
    state = next;
    opts?.onStatusChange?.(next, detail);
  };

  const emitOnce = async () => {
    if (!socket || socket.readyState !== WebSocket.OPEN) return;
    try {
      const payload = await collectBrainTelemetry();
      socket.send(JSON.stringify({ type: 'node.heartbeat', payload }));
    } catch {
      // Never emit synthetic telemetry on read failure
    }
  };

  const connect = () => {
    if (stopped) return;
    setState('CONNECTING', wsUrl);
    try {
      const ws = new WebSocket(wsUrl);
      socket = ws;

      ws.addEventListener('open', () => {
        setState('CONNECTED', wsUrl);
        void emitOnce();
        if (timer) clearInterval(timer);
        timer = setInterval(() => {
          void emitOnce();
        }, intervalMs);
      });

      ws.addEventListener('close', () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
        if (!stopped) {
          setState('OFFLINE', 'WebSocket disconnected; retrying in 5s');
          reconnectTimer = setTimeout(connect, 5000);
        }
      });

      ws.addEventListener('error', () => {
        setState('OFFLINE', `Unable to reach ${wsUrl}`);
      });
    } catch (err) {
      setState('OFFLINE', err instanceof Error ? err.message : 'WebSocket unavailable');
      if (!stopped) {
        reconnectTimer = setTimeout(connect, 5000);
      }
    }
  };

  connect();

  return {
    stop: () => {
      stopped = true;
      if (timer) clearInterval(timer);
      if (reconnectTimer) clearTimeout(reconnectTimer);
      if (socket && socket.readyState === WebSocket.OPEN) {
        socket.close();
      }
      setState('OFFLINE', 'Stopped');
    },
    getConnectionState: () => state,
  };
}
