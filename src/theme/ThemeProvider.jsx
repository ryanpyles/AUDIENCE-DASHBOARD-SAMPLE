import { createContext, useContext, useMemo, useState } from 'react';
import { buildTheme } from './theme.js';

const ThemeContext = createContext(null);

export function ThemeProvider({ children, defaultMode = 'dark' }) {
  const [mode, setMode] = useState(defaultMode);
  const theme = useMemo(() => buildTheme(mode), [mode]);
  const value = useMemo(
    () => ({
      theme,
      mode,
      setMode,
      toggle: () => setMode((m) => (m === 'dark' ? 'light' : 'dark')),
    }),
    [theme, mode]
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside a ThemeProvider');
  return ctx;
}
