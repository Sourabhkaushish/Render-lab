import { useEffect, useRef } from 'react';
import { reportRender } from '../store/renderStatsStore.js';

/**
 * Tracks how many times the calling component has rendered.
 * Reports every render to the shared renderStatsStore under `name`,
 * so the live Render Tree diagram can visualize it in real time.
 *
 * @param {string} name - a stable, human-readable id for this component
 * @returns {number} the number of times this component instance has rendered
 */
export function useRenderTracker(name) {
  const countRef = useRef(0);
  countRef.current += 1;

  useEffect(() => {
    reportRender(name);
  });

  return countRef.current;
}
