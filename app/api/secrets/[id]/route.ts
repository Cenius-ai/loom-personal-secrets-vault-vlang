import { getSecret, updateSecret, deleteSecret } from '@/lib/data';
import { requireAuth, jsonResponse } from '@/lib/api-helpers';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireAuth(request);
  if (auth) return auth;

  const { id } = await params;
  const secret = getSecret(id);
  if (!secret) return jsonResponse({ error: 'Secret not found' }, 404);
  return jsonResponse(secret);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireAuth(request);
  if (auth) return auth;

  const { id } = await params;

  let body: { name?: string; username?: string; password?: string; url?: string; notes?: string; folderId?: string };
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  const updates: Record<string, string | undefined> = {};
  if (body.name !== undefined) {
    const n = body.name.trim();
    if (!n || n.length > 200) return jsonResponse({ error: 'Name must be 1–200 characters' }, 400);
    updates.name = n;
  }
  if (body.username !== undefined) {
    const u = body.username.trim();
    if (!u || u.length > 200) return jsonResponse({ error: 'Username must be 1–200 characters' }, 400);
    updates.username = u;
  }
  if (body.password !== undefined) {
    if (body.password.length > 500) return jsonResponse({ error: 'Password must be ≤500 characters' }, 400);
    updates.password = body.password;
  }
  if (body.url !== undefined) updates.url = body.url.trim() || '';
  if (body.notes !== undefined) updates.notes = body.notes.trim() || '';
  if (body.folderId !== undefined) updates.folderId = body.folderId.trim();

  const secret = updateSecret(id, updates);
  if (!secret) return jsonResponse({ error: 'Secret not found or invalid folderId' }, 404);
  return jsonResponse(secret);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireAuth(request);
  if (auth) return auth;

  const { id } = await params;
  const ok = deleteSecret(id);
  if (!ok) return jsonResponse({ error: 'Secret not found' }, 404);
  return jsonResponse({ success: true });
}
