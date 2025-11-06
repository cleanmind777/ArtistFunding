import React, { createContext, useContext, useMemo } from 'react';
import { colors, typography, spacing, radius, shadows, Theme } from './tokens';

type ThemeContextValue = Theme;

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const value = useMemo<ThemeContextValue>(() => {
    return {
      colors,
      typography,
      spacing,
      radius,
      shadows
    };
  }, []);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

