import { useEffect, useState } from 'react';

/**
 * A custom hook that re-renders its caller once per `intervalMs`,
 * returning the current time. Demonstrates encapsulating a
 * setInterval + cleanup lifecycle inside a reusable hook.
 */
export function useTick(intervalMs = 1000) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return now;
}
