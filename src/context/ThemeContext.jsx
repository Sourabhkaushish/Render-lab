import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext(null);

export const THEMES = {
  amber: { label: 'Amber', color: '#f5a623' },
  blue: { label: 'Blue', color: '#6ec1ff' },
  green: { label: 'Green', color: '#4ade80' },
};

export function ThemeProvider({ children }) {
  const [themeKey, setThemeKey] = useState('amber');
  const value = { themeKey, theme: THEMES[themeKey], setThemeKey };
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside a ThemeProvider');
  return ctx;
}
