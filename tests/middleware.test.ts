import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import { middleware } from '@/middleware';

describe('host rewrite middleware', () => {
  it('normalizes loopback rewrite protocol to http when behind a TLS-terminating proxy', () => {
    const request = new NextRequest('https://localhost:3410/', {
      headers: {
        host: 'hvac.unykorn.ai',
        'x-forwarded-proto': 'https',
      },
    });

    const response = middleware(request);
    expect(response.headers.get('x-middleware-rewrite')).toBe('http://localhost:3410/platform');
  });

  it('bypasses platform rewrite when ?view=homeowner is requested on hvac.unykorn.ai', () => {
    const request = new NextRequest('https://localhost:3410/?view=homeowner', {
      headers: {
        host: 'hvac.unykorn.ai',
      },
    });

    const response = middleware(request);
    expect(response.headers.get('x-middleware-rewrite')).toBeNull();
  });

  it('preserves https on non-loopback hosts', () => {
    const request = new NextRequest('https://hvac.unykorn.ai/', {
      headers: {
        host: 'hvac.unykorn.ai',
      },
    });

    const response = middleware(request);
    expect(response.headers.get('x-middleware-rewrite')).toBe('https://hvac.unykorn.ai/platform');
  });
});
