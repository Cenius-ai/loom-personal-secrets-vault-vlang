import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { isMasterPasswordSet } from '@/lib/auth';

/**
 * Returns a 401 response if the request is not authenticated.
 * Returns null if auth passes.
 *
 * Auth is only enforced when a master password has been set.
 * If no master password is set yet, all routes are open (setup mode).
 */
export function requireAuth(request: Request): NextResponse | null {
  if (!isMasterPasswordSet()) return null;

  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Unauthorized — missing token' }, { status: 401 });
  }

  const token = authHeader.slice(7);
  if (!verifyToken(token)) {
    return NextResponse.json({ error: 'Unauthorized — invalid token' }, { status: 401 });
  }

  return null;
}

export function apiHeaders(): Record<string, string> {
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  };
}

export function jsonResponse(body: unknown, status = 200): NextResponse {
  return NextResponse.json(body, { status, headers: apiHeaders() });
}
