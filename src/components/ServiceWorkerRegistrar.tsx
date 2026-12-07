'use client';

import { useEffect } from 'react';
import { flushQueuedDiagnostics } from '@/lib/offline/sync-queue';

export function ServiceWorkerRegistrar() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => undefined);
    }
    const handleOnline = () => {
      flushQueuedDiagnostics().catch(() => undefined);
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, []);

  return null;
}
