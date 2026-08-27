import { isMasterPasswordSet, verifyMasterPassword } from '@/lib/auth';
import { jsonResponse } from '@/lib/api-helpers';

export async function POST(request: Request) {
  if (!isMasterPasswordSet()) {
    return jsonResponse({ error: 'No master password has been set' }, 400);
  }

  let body: { password?: string };
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  const password = (body.password ?? '');
  const token = await verifyMasterPassword(password);

  if (!token) {
    return jsonResponse({ error: 'Incorrect master password' }, 401);
  }

  return jsonResponse({ token });
}
