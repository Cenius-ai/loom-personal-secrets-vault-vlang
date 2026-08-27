import fs from 'node:fs';
import path from 'node:path';
import type { AppStore, Folder, Secret } from './types';
import { createSeedData } from './seed';

const STORE_DIR = path.join(process.cwd(), 'data');
const STORE_PATH = path.join(STORE_DIR, 'store.json');

let store: AppStore | null = null;

function ensureDir(): void {
  if (!fs.existsSync(STORE_DIR)) {
    fs.mkdirSync(STORE_DIR, { recursive: true });
  }
}

export function getStore(): AppStore {
  if (store) return store;

  ensureDir();

  if (fs.existsSync(STORE_PATH)) {
    try {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      store = JSON.parse(raw) as AppStore;
      return store!;
    } catch {
      // Corrupt store — re-seed
      store = createSeedData();
      flushStore();
      return store!;
    }
  }

  store = createSeedData();
  flushStore();
  return store!;
}

export function flushStore(): void {
  ensureDir();
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
}

/* ── Folder CRUD ─────────────────────────────────────── */

export function listFolders(): Folder[] {
  return getStore().folders;
}

export function getFolder(id: string): Folder | undefined {
  return getStore().folders.find((f) => f.id === id);
}

export function createFolder(name: string): Folder {
  const s = getStore();
  const now = new Date().toISOString();
  const folder: Folder = { id: crypto.randomUUID(), name, createdAt: now, updatedAt: now };
  s.folders.push(folder);
  flushStore();
  return folder;
}

export function updateFolder(id: string, name: string): Folder | null {
  const s = getStore();
  const folder = s.folders.find((f) => f.id === id);
  if (!folder) return null;
  folder.name = name;
  folder.updatedAt = new Date().toISOString();
  flushStore();
  return folder;
}

export function deleteFolder(id: string): boolean {
  const s = getStore();
  const idx = s.folders.findIndex((f) => f.id === id);
  if (idx === -1) return false;
  s.folders.splice(idx, 1);
  // Cascade-delete secrets in this folder
  s.secrets = s.secrets.filter((sec) => sec.folderId !== id);
  flushStore();
  return true;
}

/* ── Secret CRUD ─────────────────────────────────────── */

export function listSecrets(folderId?: string): Secret[] {
  const all = getStore().secrets;
  if (folderId) return all.filter((s) => s.folderId === folderId);
  return all;
}

export function getSecret(id: string): Secret | undefined {
  return getStore().secrets.find((s) => s.id === id);
}

export function createSecret(
  folderId: string,
  data: { name: string; username: string; password: string; url?: string; notes?: string },
): Secret | null {
  const s = getStore();
  if (!s.folders.find((f) => f.id === folderId)) return null;
  const now = new Date().toISOString();
  const secret: Secret = {
    id: crypto.randomUUID(),
    folderId,
    name: data.name,
    username: data.username,
    password: data.password,
    url: data.url ?? null,
    notes: data.notes ?? null,
    createdAt: now,
    updatedAt: now,
  };
  s.secrets.push(secret);
  flushStore();
  return secret;
}

export function updateSecret(
  id: string,
  data: { name?: string; username?: string; password?: string; url?: string; notes?: string; folderId?: string },
): Secret | null {
  const s = getStore();
  const secret = s.secrets.find((sec) => sec.id === id);
  if (!secret) return null;

  if (data.folderId !== undefined && !s.folders.find((f) => f.id === data.folderId)) return null;

  if (data.name !== undefined) secret.name = data.name;
  if (data.username !== undefined) secret.username = data.username;
  if (data.password !== undefined) secret.password = data.password;
  if (data.url !== undefined) secret.url = data.url || null;
  if (data.notes !== undefined) secret.notes = data.notes || null;
  if (data.folderId !== undefined) secret.folderId = data.folderId;
  secret.updatedAt = new Date().toISOString();
  flushStore();
  return secret;
}

export function deleteSecret(id: string): boolean {
  const s = getStore();
  const idx = s.secrets.findIndex((sec) => sec.id === id);
  if (idx === -1) return false;
  s.secrets.splice(idx, 1);
  flushStore();
  return true;
}

/* ── Search ──────────────────────────────────────────── */

export function searchSecrets(query: string): Secret[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return getStore().secrets.filter(
    (s) => s.name.toLowerCase().includes(q) || s.username.toLowerCase().includes(q),
  );
}

/* ── Auth helpers ────────────────────────────────────── */

export function getAuth() {
  return getStore().auth;
}

export function setMasterPasswordHash(hash: string): void {
  const s = getStore();
  s.auth.masterPasswordHash = hash;
  flushStore();
}

export function setAuthToken(token: string): void {
  const s = getStore();
  s.auth.token = token;
  flushStore();
}

export function clearAuthToken(): void {
  const s = getStore();
  s.auth.token = null;
  flushStore();
}
