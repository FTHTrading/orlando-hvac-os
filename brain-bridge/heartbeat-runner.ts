import { startHeartbeatEmitter } from './telemetry';

const wsUrl = process.env.BRAIN_WS_URL || 'ws://127.0.0.1:4410/ws/nodes';
console.log(`[brain-bridge] Starting telemetry heartbeat emitter -> ${wsUrl} (every 5000ms)`);

const controller = startHeartbeatEmitter({
  wsUrl,
  intervalMs: 5000,
  onStatusChange: (state, detail) => {
    console.log(`[brain-bridge] ${new Date().toISOString()} state=${state}${detail ? ` (${detail})` : ''}`);
  },
});

const shutdown = () => {
  console.log('[brain-bridge] Shutting down telemetry emitter...');
  controller.stop();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
