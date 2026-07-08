import { useSyncExternalStore } from 'react';
import { subscribe, getStats } from '../store/renderStatsStore.js';

/**
 * Subscribes to the shared render-tracking store.
 * Only the components that call this (e.g. the RenderTree diagram)
 * re-render when the store updates — nothing else is affected.
 */
export function useRenderStats() {
  return useSyncExternalStore(subscribe, getStats, getStats);
}
