// A tiny external store (outside React) that keeps track of how many times
// each named component has rendered. Components "report" a render, and the
// live Render Tree in the Hero section "subscribes" to the store with
// useSyncExternalStore so it can visualize renders as they happen —
// without dragging every reporting component into a re-render loop.

let stats = {};
let sequence = 0;
const listeners = new Set();

export function reportRender(name) {
  sequence += 1;
  stats = {
    ...stats,
    [name]: {
      count: (stats[name]?.count || 0) + 1,
      lastSequence: sequence,
    },
  };
  listeners.forEach((listener) => listener());
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getStats() {
  return stats;
}
