import { useEffect, useState } from 'react';

/**
 * A custom hook that behaves like useState, but persists the value
 * to localStorage so it survives page refreshes.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore write errors (e.g. private browsing storage limits)
    }
  }, [key, value]);

  return [value, setValue];
}
