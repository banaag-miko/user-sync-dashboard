export interface User {
  id: number;
  name: string;
  email: string;
  synced_at: string | null;
  created_at?: string;
}

export interface SyncUserRequest {
  userId: number;
}

export interface SyncUserResponse {
  success: boolean;
  message: string;
  user?: User;
  error?: string;
}