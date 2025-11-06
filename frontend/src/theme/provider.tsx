import React, { createContext, useContext, useMemo } from 'react';
import { Appearance, ColorSchemeName, useColorScheme } from 'react-native';
import { colors, typography, spacing, radius, shadows, Theme, ColorScheme } from './tokens';

type ThemeContextValue = Theme & {
  toggleScheme: (scheme?: ColorScheme) => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

let forcedScheme: ColorScheme | null = null;

export function useThemeColorScheme(): ColorSchemeName {
  const rnScheme = useColorScheme();
  return (forcedScheme ?? rnScheme ?? 'light') as ColorSchemeName;
}

export const ThemeProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const scheme = useThemeColorScheme() as ColorScheme;

  const value = useMemo<ThemeContextValue>(() => {
    const palette = scheme === 'dark' ? colors.dark : colors.light;
    const depth = scheme === 'dark' ? shadows.dark : shadows.light;
    return {
      scheme,
      colors: palette,
      typography,
      spacing,
      radius,
      shadows: depth,
      toggleScheme: (next) => {
        if (next) {
          forcedScheme = next;
        } else {
          forcedScheme = forcedScheme === 'light' ? 'dark' : 'light';
        }
        // Inform RN Appearance listeners
        // Note: This does not truly switch system theme; it's an app-level override.
        // Consumers listen via context, not Appearance.
      }
    };
  }, [scheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

