import React, { createContext, useContext, useMemo } from 'react';
import { colors as rawColors, typography, spacing, radius, shadows, Theme } from './tokens';

type ResolvedColors = Omit<Theme['colors'], 'border'> & {
  border: string;
};

type ThemeContextValue = Omit<Theme, 'colors'> & {
  colors: ResolvedColors;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const value = useMemo<ThemeContextValue>(() => {
    const resolvedColors: ResolvedColors = {
      ...rawColors,
      border: rawColors.border.light, // Resolve border to a string value
    };
    
    return {
      colors: resolvedColors,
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

