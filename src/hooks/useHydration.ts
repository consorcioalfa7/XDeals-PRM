'use client';

// ==========================================
// XDeals Control - Hydration Hook
// ==========================================

import { useSyncExternalStore, useCallback } from 'react';

// Empty subscribe function for useSyncExternalStore
const emptySubscribe = () => () => {};

// Get snapshot for client-side
const getClientSnapshot = () => true;

// Get snapshot for server-side
const getServerSnapshot = () => false;

/**
 * Hook to check if the component is hydrated (mounted on client)
 * Uses useSyncExternalStore to avoid hydration mismatches
 */
export function useHydration() {
  return useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );
}
