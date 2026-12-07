import { NextResponse } from 'next/server';
import { collectBrainTelemetry } from '@brain/telemetry';

export async function GET() {
  try {
    const telemetry = await collectBrainTelemetry();
    return NextResponse.json(telemetry, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
        'X-ERC-8004-Agent': telemetry.erc8004.agentId,
        'X-UnyDNA-Version': telemetry.erc8004.proofScheme,
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        nodeId: 'orlando-hvac-os',
        cluster: 'storefront',
        agentOwner: 'Hobbs',
        status: 'DEGRADED',
        error: err instanceof Error ? err.message : 'Telemetry collection failed',
      },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
