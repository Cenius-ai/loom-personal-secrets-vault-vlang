export interface Folder {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Secret {
  id: string;
  folderId: string;
  name: string;
  username: string;
  password: string;
  url: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  masterPasswordHash: string | null;
  token: string | null;
}

export interface AppStore {
  folders: Folder[];
  secrets: Secret[];
  auth: AuthState;
}
