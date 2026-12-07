const DB_NAME = 'climatecraft_offline_db';
const STORE_NAME = 'pending_diagnostics';

export interface QueuedDiagnosticSubmission {
  id: string;
  queuedAt: string;
  payload: Record<string, unknown>;
}

function openOfflineDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function enqueueOfflineDiagnostic(payload: Record<string, unknown>): Promise<QueuedDiagnosticSubmission> {
  const item: QueuedDiagnosticSubmission = {
    id: `OFF-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    queuedAt: new Date().toISOString(),
    payload,
  };
  const db = await openOfflineDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(item);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  return item;
}

export async function listQueuedDiagnostics(): Promise<QueuedDiagnosticSubmission[]> {
  try {
    const db = await openOfflineDb();
    return await new Promise<QueuedDiagnosticSubmission[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => resolve((req.result as QueuedDiagnosticSubmission[]) ?? []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function removeQueuedDiagnostic(id: string): Promise<void> {
  const db = await openOfflineDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function flushQueuedDiagnostics(): Promise<{ synced: number; remaining: number }> {
  const items = await listQueuedDiagnostics();
  let synced = 0;
  for (const item of items) {
    try {
      const res = await fetch('/api/diagnostics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item.payload),
      });
      if (res.ok) {
        await removeQueuedDiagnostic(item.id);
        synced += 1;
      }
    } catch {
      break;
    }
  }
  const remaining = (await listQueuedDiagnostics()).length;
  return { synced, remaining };
}
