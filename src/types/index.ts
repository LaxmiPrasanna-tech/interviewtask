// src/types/index.ts

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
  version: number;
  is_deleted: boolean;
  sync_status: 'pending' | 'synced' | 'error';
  server_id?: string;
  last_synced_at?: string;
}

export interface SyncQueueItem {
  id: string;
  task_id: string;
  operation: 'create' | 'update' | 'delete';
  data: string;
  created_at: string;
  retry_count: number;
  error_message?: string;
}

export interface BatchSyncRequest {
  items: SyncQueueItem[];
}

export interface BatchSyncResponse {
  success: boolean;
  failed?:boolean;
  results: {
    id: string;
    status: 'success' | 'error' | 'conflict';
    message?: string;
    serverData?: Partial<Task>;
  }[];
}

export interface SyncResult {
  total: number;
  successCount: number;
  errorCount: number;
  failedCount:number;
  conflictsResolved: number;
}
