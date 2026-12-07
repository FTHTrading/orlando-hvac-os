import {
  decideOutboundApproval,
  getAdminOverviewSnapshot,
  listDiagnostics,
  stageOutboundApproval,
} from '@/lib/db/repository';
import { fetchOrlandoWeather } from '@/lib/weather/orlando';
import { collectBrainTelemetry } from './telemetry';

export interface BrainCommandCatalogItem {
  command: string;
  mode: 'read_only' | 'approval_gated';
  description: string;
}

export const BRAIN_COMMAND_CATALOG: BrainCommandCatalogItem[] = [
  {
    command: 'list_commands',
    mode: 'read_only',
    description: 'Return all diagnostic and approval-gated commands registered on this node.',
  },
  {
    command: 'health_snapshot',
    mode: 'read_only',
    description: 'Fetch live telemetry, database storage mode, provenance integrity, and NOAA KMCO weather status.',
  },
  {
    command: 'queue_depth',
    mode: 'read_only',
    description: 'Inspect active dispatch jobs, emergency count, and pending Kevan Hold Rule approvals.',
  },
  {
    command: 'recent_diagnostics',
    mode: 'read_only',
    description: 'Read latest HVAC field diagnostic & EPA Section 608 refrigerant logs.',
  },
  {
    command: 'trigger_weather_advisory',
    mode: 'approval_gated',
    description: 'Stage a Central Florida storm/heatwave advisory into the Approval Gate Router (AWAITING_KEVAN_APPROVAL).',
  },
  {
    command: 'dispatch_social_proof',
    mode: 'approval_gated',
    description: 'Stage a trilingual installation proof post into the Approval Gate Router (AWAITING_KEVAN_APPROVAL).',
  },
  {
    command: 'stage_tuneup_campaign',
    mode: 'approval_gated',
    description: 'Stage a seasonal 6-month Comfort Club tune-up SMS reminder (AWAITING_KEVAN_APPROVAL).',
  },
  {
    command: 'deploy_production_release',
    mode: 'approval_gated',
    description: 'Request production deployment / DNS cutover approval (never executes without explicit confirmation).',
  },
  {
    command: 'reset_sandbox_state',
    mode: 'approval_gated',
    description: 'Request approval to clear operational sandbox records back to clean production state.',
  },
  {
    command: 'approve_staged_action',
    mode: 'approval_gated',
    description: 'Confirm a pending Approval Gate item using exact confirmationToken "APPROVE <id>".',
  },
];

export type BrainCommandResult =
  | {
      ok: true;
      mode: 'read_only';
      command: string;
      status: 'EXECUTED';
      data: unknown;
    }
  | {
      ok: true;
      mode: 'approval_gated';
      command: string;
      status: 'AWAITING_KEVAN_APPROVAL' | 'APPROVED';
      approvalId: string;
      confirmationCommand: string;
      data: unknown;
    }
  | {
      ok: false;
      command: string;
      status: 'REJECTED' | 'UNKNOWN_COMMAND';
      error: string;
    };

export async function handleBrainCommand(input: {
  command: string;
  args?: Record<string, unknown>;
  confirmationToken?: string;
}): Promise<BrainCommandResult> {
  const command = input.command.trim();

  if (command === 'list_commands') {
    return {
      ok: true,
      mode: 'read_only',
      command,
      status: 'EXECUTED',
      data: { commands: BRAIN_COMMAND_CATALOG },
    };
  }

  if (command === 'health_snapshot') {
    const [telemetry, weather] = await Promise.all([collectBrainTelemetry(), fetchOrlandoWeather(false)]);
    return {
      ok: true,
      mode: 'read_only',
      command,
      status: 'EXECUTED',
      data: { telemetry, weather },
    };
  }

  if (command === 'queue_depth') {
    const snapshot = await getAdminOverviewSnapshot();
    const pendingItems = snapshot.approvals.filter((a) => a.status === 'pending');
    return {
      ok: true,
      mode: 'read_only',
      command,
      status: 'EXECUTED',
      data: {
        activeJobs: snapshot.jobs.filter((j) => j.status !== 'completed').length,
        emergencyJobs: snapshot.jobs.filter((j) => j.urgencyLevel === 'emergency' && j.status !== 'completed').length,
        pendingApprovals: pendingItems.length,
        pendingIds: pendingItems.map((p) => p.id),
      },
    };
  }

  if (command === 'recent_diagnostics') {
    const diag = await listDiagnostics();
    return {
      ok: true,
      mode: 'read_only',
      command,
      status: 'EXECUTED',
      data: {
        diagnosticsCount: diag.diagnostics.length,
        refrigerantLogsCount: diag.refrigerantLogs.length,
        latestDiagnostics: diag.diagnostics.slice(0, 5),
      },
    };
  }

  // Explicit Kevan Hold Rule Approval Execution
  if (command === 'approve_staged_action') {
    const token = input.confirmationToken?.trim() ?? '';
    const match = token.match(/^APPROVE\s+([A-Za-z0-9-]+)$/i);
    if (!match) {
      return {
        ok: false,
        command,
        status: 'REJECTED',
        error: 'Valid confirmationToken required in format "APPROVE <id>".',
      };
    }
    const id = match[1].toUpperCase();
    const updated = await decideOutboundApproval({
      id,
      decision: 'approve',
      note: 'Confirmed via Sovereign Brain Command Handler',
    });
    if (!updated) {
      return {
        ok: false,
        command,
        status: 'REJECTED',
        error: `Approval item ${id} not found.`,
      };
    }
    return {
      ok: true,
      mode: 'approval_gated',
      command,
      status: 'APPROVED',
      approvalId: updated.id,
      confirmationCommand: `APPROVE ${updated.id}`,
      data: updated,
    };
  }

  // All write / outbound / deploy commands strictly stage into the Approval Gate Router
  const gatedMap: Record<
    string,
    { channel: 'sms' | 'email' | 'gbp_post'; subject: string; body: string }
  > = {
    trigger_weather_advisory: {
      channel: 'sms',
      subject: 'Brain Command: Orlando Weather Advisory Batch',
      body: `Requested by Sovereign Brain Command Center: stage Central Florida weather advisory alerts for Comfort Club members.`,
    },
    dispatch_social_proof: {
      channel: 'gbp_post',
      subject: 'Brain Command: Trilingual Visual Proof Publish',
      body: `Requested by Sovereign Brain Command Center: publish verified Central Florida installation proof update.`,
    },
    stage_tuneup_campaign: {
      channel: 'sms',
      subject: 'Brain Command: Semi-Annual Tune-Up Campaign',
      body: `Requested by Sovereign Brain Command Center: stage 6-month Comfort Club preventive tune-up SMS reminders.`,
    },
    deploy_production_release: {
      channel: 'email',
      subject: 'Brain Command: Production Deployment / Cutover Request',
      body: `Production release or DNS cutover requested for orlando-hvac-os (${JSON.stringify(input.args ?? {})}). Held pending Kevan approval.`,
    },
    reset_sandbox_state: {
      channel: 'email',
      subject: 'Brain Command: Reset Sandbox State Request',
      body: `Clean production reset requested via Sovereign Brain Command Center. Held pending Kevan approval.`,
    },
  };

  const spec = gatedMap[command];
  if (!spec) {
    return {
      ok: false,
      command,
      status: 'UNKNOWN_COMMAND',
      error: `Command "${command}" is not registered on node orlando-hvac-os.`,
    };
  }

  const staged = await stageOutboundApproval({
    channel: spec.channel,
    recipient: 'kevan-approval-gate',
    language: 'en',
    subject: spec.subject,
    body: spec.body,
    relatedEntityId: 'orlando-hvac-os',
    agentName: 'sovereign-brain-command-gate',
  });

  return {
    ok: true,
    mode: 'approval_gated',
    command,
    status: 'AWAITING_KEVAN_APPROVAL',
    approvalId: staged.id,
    confirmationCommand: `APPROVE ${staged.id}`,
    data: {
      staged,
      message: `Staged under Kevan Hold Rule. Confirm with command "APPROVE ${staged.id}" before execution.`,
    },
  };
}
