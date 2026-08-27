import { listFolders, createFolder } from '@/lib/data';
import { requireAuth, jsonResponse } from '@/lib/api-helpers';

export async function GET(request: Request) {
  const auth = requireAuth(request);
  if (auth) return auth;
  return jsonResponse(listFolders());
}

export async function POST(request: Request) {
  const auth = requireAuth(request);
  if (auth) return auth;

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

  const folder = createFolder(name);
  return jsonResponse(folder, 201);
}
