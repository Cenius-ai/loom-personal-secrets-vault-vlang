import { isMasterPasswordSet, setupMasterPassword } from '@/lib/auth';
import { jsonResponse } from '@/lib/api-helpers';

export async function POST(request: Request) {
  if (isMasterPasswordSet()) {
    return jsonResponse({ error: 'Master password already set' }, 409);
  }

  let body: { password?: string };
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  const password = (body.password ?? '');
  if (password.length < 3 || password.length > 128) {
    return jsonResponse({ error: 'Password must be 3–128 characters' }, 400);
  }

  const token = await setupMasterPassword(password);
  return jsonResponse({ token }, 201);
}
