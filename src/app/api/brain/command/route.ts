import { NextResponse } from 'next/server';
import { z } from 'zod';
import { BRAIN_COMMAND_CATALOG, handleBrainCommand } from '@brain/command-handler';

const CommandRequestSchema = z.object({
  command: z.string().min(2).max(80),
  args: z.record(z.unknown()).optional(),
  confirmationToken: z.string().optional(),
});

export async function GET() {
  return NextResponse.json({
    ok: true,
    nodeId: 'orlando-hvac-os',
    agentOwner: 'Hobbs',
    erc8004AgentId: 'unykorn:agent:hobbs:orlando-hvac-os',
    commands: BRAIN_COMMAND_CATALOG,
  });
}

export async function POST(request: Request) {
  try {
    const parsed = CommandRequestSchema.parse(await request.json());
    const result = await handleBrainCommand(parsed);
    const status = result.ok ? (result.status === 'AWAITING_KEVAN_APPROVAL' ? 202 : 200) : 400;
    return NextResponse.json(result, {
      status,
      headers: {
        'X-ERC-8004-Agent': 'unykorn:agent:hobbs:orlando-hvac-os',
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        status: 'REJECTED',
        error: err instanceof Error ? err.message : 'Invalid brain command payload',
      },
      { status: 400 }
    );
  }
}
