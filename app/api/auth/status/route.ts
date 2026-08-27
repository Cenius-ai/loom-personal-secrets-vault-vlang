import { isMasterPasswordSet } from '@/lib/auth';
import { jsonResponse } from '@/lib/api-helpers';

export async function GET() {
  return jsonResponse({ set: isMasterPasswordSet() });
}
