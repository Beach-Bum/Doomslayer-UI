import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import type { ThemeColors } from './themes';
import { themes, themeNames } from './themes';
import { typography, spacing, metrics } from './tokens';

export interface ThemeContextValue {
  currentTheme: string;
  colors: ThemeColors;
  typography: typeof typography;
  spacing: typeof spacing;
  metrics: typeof metrics;
  themeNames: string[];
  setTheme: (name: string) => void;
}

const ThemeContext = createContext<ThemeContextValue>(null!);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState('default');

  const setTheme = useCallback((name: string) => {
    if (themes[name]) {
      setCurrentTheme(name);
    }
  }, []);

  const value = useMemo(
    () => ({
      currentTheme,
      colors: themes[currentTheme],
      typography,
      spacing,
      metrics,
      themeNames,
      setTheme,
    }),
    [currentTheme, setTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
