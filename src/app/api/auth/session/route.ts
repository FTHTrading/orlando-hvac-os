import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const COOKIE_NAME = 'climatecraft_role_session';
const SessionSchema = z.object({
  role: z.enum(['homeowner', 'technician', 'admin']),
  displayName: z.string().min(2).max(80).default('Guest User'),
});

function getSessionSecret(): string {
  return process.env.AUTH_SESSION_SECRET?.trim() || 'local-dev-climatecraft-session-key';
}

function signPayload(payloadB64: string): string {
  return crypto.createHmac('sha256', getSessionSecret()).update(payloadB64).digest('hex');
}

export async function GET() {
  const store = await cookies();
  const raw = store.get(COOKIE_NAME)?.value;
  if (!raw || !raw.includes('.')) {
    return NextResponse.json({ role: 'homeowner', displayName: 'Homeowner', authenticated: false });
  }
  const [payloadB64, sig] = raw.split('.');
  if (signPayload(payloadB64) !== sig) {
    return NextResponse.json({ role: 'homeowner', displayName: 'Homeowner', authenticated: false });
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      role: string;
      displayName: string;
    };
    return NextResponse.json({ ...parsed, authenticated: true });
  } catch {
    return NextResponse.json({ role: 'homeowner', displayName: 'Homeowner', authenticated: false });
  }
}

export async function POST(request: Request) {
  try {
    const body = SessionSchema.parse(await request.json());
    const payloadB64 = Buffer.from(JSON.stringify(body), 'utf8').toString('base64url');
    const sig = signPayload(payloadB64);
    const res = NextResponse.json({ ok: true, ...body, authenticated: true });
    res.cookies.set(COOKIE_NAME, `${payloadB64}.${sig}`, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Invalid session request' },
      { status: 400 }
    );
  }
}
