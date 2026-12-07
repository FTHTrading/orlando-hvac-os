import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

function loadJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(repoRoot, relPath), 'utf8'));
}

async function main() {
  const spatial = loadJson('brain-bridge/spatial-node.json');
  const pkg = loadJson('package.json');

  const centerUrl = (process.env.BRAIN_CENTER_URL || 'http://127.0.0.1:4410').replace(/\/$/, '');
  const registerUrl = `${centerUrl}/api/registry/register`;
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000').replace(/\/$/, '');

  const manifest = {
    nodeId: spatial.nodeId,
    displayName: spatial.displayName,
    version: pkg.version,
    cluster: spatial.cluster,
    agentOwner: spatial.agentOwner,
    erc8004AgentId: spatial.erc8004AgentId,
    baseUrl: appUrl,
    endpoints: {
      status: `${appUrl}${spatial.endpoints.status}`,
      command: `${appUrl}${spatial.endpoints.command}`,
      llms: `${appUrl}${spatial.endpoints.llms}`,
      agentBookingAvailability: `${appUrl}${spatial.endpoints.agentBookingAvailability}`,
      telnyxWebhook: `${appUrl}${spatial.endpoints.telnyxWebhook}`,
    },
    spatialNode: spatial,
    registeredAt: new Date().toISOString(),
  };

  console.log(`[brain-bridge] Registering node "${manifest.nodeId}" (agent=${manifest.agentOwner}) -> ${registerUrl}`);

  try {
    const res = await fetch(registerUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-ERC-8004-Agent': manifest.erc8004AgentId,
      },
      body: JSON.stringify(manifest),
      signal: AbortSignal.timeout(5000),
    });

    const bodyText = await res.text();
    if (!res.ok) {
      console.error(`[brain-bridge] Registry returned HTTP ${res.status}: ${bodyText.slice(0, 300)}`);
      process.exitCode = 1;
    } else {
      console.log(`[brain-bridge] Registered OK (HTTP ${res.status}): ${bodyText.slice(0, 300)}`);
    }
  } catch (err) {
    console.error(
      `[brain-bridge] OFFLINE: Could not reach ${registerUrl} (${err instanceof Error ? err.message : 'connection error'}).`
    );
    process.exitCode = 1;
  }

  // Optional Obsidian MOC update when OBSIDIAN_MOC_PATH is explicitly configured
  const mocPath = process.env.OBSIDIAN_MOC_PATH?.trim();
  if (mocPath) {
    try {
      const resolved = path.resolve(mocPath);
      const entryLine = `- [[${manifest.nodeId}]] (${manifest.cluster} | Agent: ${manifest.agentOwner} | Status: ${manifest.endpoints.status})`;
      const existing = fs.existsSync(resolved) ? fs.readFileSync(resolved, 'utf8') : '# Sovereign Brain Topology MOC\n\n';
      if (!existing.includes(`[[${manifest.nodeId}]]`)) {
        fs.mkdirSync(path.dirname(resolved), { recursive: true });
        fs.writeFileSync(resolved, `${existing.trimEnd()}\n${entryLine}\n`, 'utf8');
        console.log(`[brain-bridge] Updated Obsidian MOC at ${resolved}`);
      }
    } catch (err) {
      console.warn(
        `[brain-bridge] Skipped Obsidian MOC update: ${err instanceof Error ? err.message : 'write failed'}`
      );
    }
  }
}

void main();
