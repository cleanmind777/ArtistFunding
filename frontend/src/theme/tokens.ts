export type ColorScheme = 'light' | 'dark';

export const colors = {
  light: {
    background: '#FFFFFF',
    surface: '#F7F7F8',
    primary: '#2C6BED',
    primaryText: '#FFFFFF',
    secondary: '#FF7A59',
    accent: '#6C5CE7',
    text: '#111214',
    textMuted: '#6B7075',
    success: '#22C55E',
    warning: '#F59E0B',
    danger: '#EF4444',
    border: '#E5E7EB',
    card: '#FFFFFF',
    overlay: 'rgba(0,0,0,0.35)'
  },
  dark: {
    background: '#0B0D12',
    surface: '#141820',
    primary: '#5B86FF',
    primaryText: '#0B0D12',
    secondary: '#FF9B7D',
    accent: '#8B7CFF',
    text: '#E6E8EB',
    textMuted: '#9AA0A6',
    success: '#22C55E',
    warning: '#F59E0B',
    danger: '#F87171',
    border: '#232833',
    card: '#0F131A',
    overlay: 'rgba(0,0,0,0.6)'
  }
} as const;

export const typography = {
  fontFamilies: {
    regular: 'Inter-Regular',
    medium: 'Inter-Medium',
    bold: 'Inter-Bold',
    monospace: 'ui-monospace, Menlo, Consolas'
  },
  fontSizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    display: 32
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6
  }
} as const;

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999
} as const;

export const shadows = {
  light: {
    sm: {
      shadowColor: '#000',
      shadowOpacity: 0.06,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 4 },
      elevation: 2
    },
    md: {
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 6 },
      elevation: 4
    }
  },
  dark: {
    sm: {
      shadowColor: '#000',
      shadowOpacity: 0.4,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 8 },
      elevation: 4
    },
    md: {
      shadowColor: '#000',
      shadowOpacity: 0.5,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 10 },
      elevation: 6
    }
  }
} as const;

export type Theme = {
  scheme: ColorScheme;
  colors: typeof colors.light;
  typography: typeof typography;
  spacing: typeof spacing;
  radius: typeof radius;
  shadows: typeof shadows.light;
};

