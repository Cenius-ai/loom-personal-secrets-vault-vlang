import { createSecret } from '@/lib/data';
import { requireAuth, jsonResponse } from '@/lib/api-helpers';

export async function POST(request: Request) {
  const auth = requireAuth(request);
  if (auth) return auth;

  let body: { folderId?: string; name?: string; username?: string; password?: string; url?: string; notes?: string };
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  const folderId = (body.folderId ?? '').trim();
  const name = (body.name ?? '').trim();
  const username = (body.username ?? '').trim();
  const password = (body.password ?? '');

  if (!folderId) return jsonResponse({ error: 'folderId is required' }, 400);
  if (!name || name.length > 200) return jsonResponse({ error: 'Secret name is required (1–200 characters)' }, 400);
  if (!username || username.length > 200) return jsonResponse({ error: 'Username is required (1–200 characters)' }, 400);
  if (!password || password.length > 500) return jsonResponse({ error: 'Password is required (1–500 characters)' }, 400);

  const secret = createSecret(folderId, {
    name,
    username,
    password,
    url: body.url?.trim() || undefined,
    notes: body.notes?.trim() || undefined,
  });

  if (!secret) return jsonResponse({ error: 'Folder not found' }, 404);
  return jsonResponse(secret, 201);
}
