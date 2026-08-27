import { getFolder, updateFolder, deleteFolder } from '@/lib/data';
import { requireAuth, jsonResponse } from '@/lib/api-helpers';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireAuth(request);
  if (auth) return auth;

  const { id } = await params;
  const folder = getFolder(id);
  if (!folder) return jsonResponse({ error: 'Folder not found' }, 404);
  return jsonResponse(folder);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireAuth(request);
  if (auth) return auth;

  const { id } = await params;
  let body: { name?: string };
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  const name = (body.name ?? '').trim();
  if (!name || name.length > 120) {
    return jsonResponse({ error: 'Folder name is required (1–120 characters)' }, 400);
  }

  const folder = updateFolder(id, name);
  if (!folder) return jsonResponse({ error: 'Folder not found' }, 404);
  return jsonResponse(folder);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = requireAuth(request);
  if (auth) return auth;

  const { id } = await params;
  const ok = deleteFolder(id);
  if (!ok) return jsonResponse({ error: 'Folder not found' }, 404);
  return jsonResponse({ success: true });
}
