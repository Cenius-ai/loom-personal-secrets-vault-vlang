import bcrypt from 'bcryptjs';
import { getAuth, setMasterPasswordHash, setAuthToken, clearAuthToken } from './data';
import { generateToken } from './seed';

const SALT_ROUNDS = 10;

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function isMasterPasswordSet(): boolean {
  return getAuth().masterPasswordHash !== null;
}

export async function setupMasterPassword(password: string): Promise<string> {
  const hash = await hashPassword(password);
  setMasterPasswordHash(hash);
  const token = generateToken();
  setAuthToken(token);
  return token;
}

export async function verifyMasterPassword(password: string): Promise<string | null> {
  const auth = getAuth();
  if (!auth.masterPasswordHash) return null;
  const ok = await verifyPassword(password, auth.masterPasswordHash);
  if (!ok) return null;
  const token = generateToken();
  setAuthToken(token);
  return token;
}

export function verifyToken(token: string): boolean {
  const auth = getAuth();
  if (!auth.token) return false;
  return auth.token === token;
}

export function logout(): void {
  clearAuthToken();
}
