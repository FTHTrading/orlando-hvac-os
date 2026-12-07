import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { collectBrainTelemetry } from '../brain-bridge/telemetry';
import { handleBrainCommand } from '../brain-bridge/command-handler';
import { resetToCleanProduction } from '../src/lib/db/repository';

const EMOJI_REGEX = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

describe('UnyKorn Sovereign Brain Bridge Integration', () => {
  it('validates spatial-node.json schema, palettes, topology edges, and zero emojis', () => {
    const raw = fs.readFileSync(
      path.resolve(__dirname, '..', 'brain-bridge', 'spatial-node.json'),
      'utf8'
    );
    expect(raw).not.toMatch(EMOJI_REGEX);

    const spatial = JSON.parse(raw) as {
      nodeId: string;
      cluster: string;
      agentOwner: string;
      visual: {
        scene: string;
        typography: string;
        themes: { dark: { base: string; copper: string }; light: { base: string; copperAccent: string } };
      };
      topologyEdges: unknown[];
      synapseFlareTriggers: Array<{ particleColor: string; chimeFrequencyHz: number }>;
    };

    expect(spatial.nodeId).toBe('orlando-hvac-os');
    expect(spatial.cluster).toBe('storefront');
    expect(spatial.agentOwner).toBe('Hobbs');
    expect(spatial.visual.scene).toBe('ObsidianField');
    expect(spatial.visual.typography).toBe('JetBrains Mono');
    expect(spatial.visual.themes.dark.base).toBe('#0b0f14');
    expect(spatial.visual.themes.dark.copper).toBe('#F5750D');
    expect(spatial.visual.themes.light.base).toBe('#e9eff6');
    expect(spatial.topologyEdges.length).toBeGreaterThanOrEqual(4);
    expect(spatial.synapseFlareTriggers.length).toBeGreaterThanOrEqual(4);
  });

  it('collects real-only telemetry without mocked state', async () => {
    const telemetry = await collectBrainTelemetry();
    expect(telemetry.nodeId).toBe('orlando-hvac-os');
    expect(telemetry.cluster).toBe('storefront');
    expect(telemetry.agentOwner).toBe('Hobbs');
    expect(['ONLINE', 'DEGRADED', 'AWAITING_APPROVAL']).toContain(telemetry.status);
    expect(telemetry.metrics.latencyMs).toBeGreaterThanOrEqual(1);
    expect(telemetry.metrics.chainId).toBeNull();
    expect(telemetry.erc8004.proofScheme).toBe('unydna-v2');
    if (telemetry.lastProofHash !== null) {
      expect(telemetry.lastProofHash).toMatch(/^[a-f0-9]{128}$/);
    }
  });

  it('executes read-only commands and stages write/deploy commands under Kevan Hold Rule', async () => {
    const readRes = await handleBrainCommand({ command: 'queue_depth' });
    expect(readRes.ok).toBe(true);
    expect(readRes.status).toBe('EXECUTED');

    const gatedRes = await handleBrainCommand({
      command: 'deploy_production_release',
      args: { target: 'vercel-prod' },
    });
    expect(gatedRes.ok).toBe(true);
    if (gatedRes.ok && gatedRes.mode === 'approval_gated') {
      expect(gatedRes.status).toBe('AWAITING_KEVAN_APPROVAL');
      expect(gatedRes.confirmationCommand).toBe(`APPROVE ${gatedRes.approvalId}`);
    }

    // Clean up test approval entry so local store stays spotless
    await resetToCleanProduction();
  });
});
