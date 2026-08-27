import { searchSecrets } from '@/lib/data';
import { requireAuth, jsonResponse } from '@/lib/api-helpers';

export async function GET(request: Request) {
  const auth = requireAuth(request);
  if (auth) return auth;

  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') ?? '';
  const results = searchSecrets(q);
  return jsonResponse(results);
}
