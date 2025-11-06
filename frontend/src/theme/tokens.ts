export const colors = {
  accent: {
    primary: '#FFAE42',
    darker: '#F7941D',
    medium: '#FFD16F',
    lightest: '#FFF6EA',
    gradient:['#EB6A00', '#FFA807'],
    darkGray: '#202020',
    gray: '#767676',
    lightGray: '#8C8C8C',
    successDark: '#298267',
    success: '#2EF145',
    successLight: '#E7F4E8',
    error: '#ED3241',
    errorLight: '#FFE2E5'
  },
  neutral: {
    light: {
      darkest: '#C5C6CC',
      dark: '#D4D6DD',
      medium: '#E8E9F1',
      light: '#F8F9FE',
      lightest: '#FFFFFF',
    },
  },
  bg: {
    darkest: '#121212',
    dark: '#1C1C1E',
    surfaceDark: '#38383A'
  },
  border: {
    dark: '#8C8C8C',
    light: '#E5E5EA'
  },
  // Font/Text colors
  font: {
    primaryDark: '#1C1C1E', // Dark text for light backgrounds
    primaryLight: '#F2F2F7', // Light text for dark backgrounds
    mutedDark: '#6B6B6B', // Muted text for light backgrounds
    mutedLight: '#A1A1AA', // Muted text for dark backgrounds
  },
  background: '#FFFFFF',
  surface: '#F7F7F8',
  primary: '#2C6BED',
  primaryText: '#FFFFFF',
  secondary: '#FF7A59',
  // accent: '#6C5CE7',
  text: '#111214',
  textMuted: '#6B7075',
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
  // border: '#E5E7EB',
  card: '#FFFFFF',
  overlay: 'rgba(0,0,0,0.35)'
} as const;

export const typography = {
  // Font families
  fontFamily: {
    sfPro: 'SF Pro Text', // iOS default, falls back to system font on Android
    sfProDisplay: 'SF Pro Display', // For larger text
  },
  
  // Text styles from Figma
  textStyles: {
    // Extra Large Title
    extraLargeTitleEmphasized: {
      fontFamily: 'SF Pro Display',
      fontWeight: '700' as const,
      fontSize: 58,
      lineHeight: 41,
      letterSpacing: 0.4,
    },
    
    // Large Title
    largeTitleRegular: {
      fontFamily: 'SF Pro Display',
      fontWeight: '400' as const,
      fontSize: 34,
      lineHeight: 41,
      letterSpacing: 0.4,
    },
    largeTitleEmphasized: {
      fontFamily: 'SF Pro Display',
      fontWeight: '700' as const,
      fontSize: 34,
      lineHeight: 41,
      letterSpacing: 0.4,
    },
    
    // Title 1
    title1Regular: {
      fontFamily: 'SF Pro Display',
      fontWeight: '400' as const,
      fontSize: 28,
      lineHeight: 34,
      letterSpacing: 0.38,
    },
    title1Emphasized: {
      fontFamily: 'SF Pro Display',
      fontWeight: '700' as const,
      fontSize: 28,
      lineHeight: 34,
      letterSpacing: 0.38,
    },
    
    // Title 2
    title2Regular: {
      fontFamily: 'SF Pro Text',
      fontWeight: '400' as const,
      fontSize: 22,
      lineHeight: 28,
      letterSpacing: -0.26,
    },
    title2Emphasized: {
      fontFamily: 'SF Pro Text',
      fontWeight: '700' as const,
      fontSize: 22,
      lineHeight: 28,
      letterSpacing: -0.26,
    },
    
    // Title 3
    title3Regular: {
      fontFamily: 'SF Pro Text',
      fontWeight: '400' as const,
      fontSize: 20,
      lineHeight: 25,
      letterSpacing: -0.45,
    },
    title3Emphasized: {
      fontFamily: 'SF Pro Text',
      fontWeight: '590' as const,
      fontSize: 20,
      lineHeight: 25,
      letterSpacing: -0.45,
    },
    
    // Headline
    headlineRegular: {
      fontFamily: 'SF Pro Text',
      fontWeight: '590' as const,
      fontSize: 17,
      lineHeight: 22,
      letterSpacing: -0.43,
    },
    headlineItalic: {
      fontFamily: 'SF Pro Text',
      fontWeight: '590' as const,
      fontStyle: 'italic' as const,
      fontSize: 17,
      lineHeight: 22,
      letterSpacing: -0.43,
    },
    
    // Body
    bodyRegular: {
      fontFamily: 'SF Pro Text',
      fontWeight: '400' as const,
      fontSize: 17,
      lineHeight: 22,
      letterSpacing: -0.43,
    },
    bodyEmphasized: {
      fontFamily: 'SF Pro Text',
      fontWeight: '590' as const,
      fontSize: 17,
      lineHeight: 22,
      letterSpacing: -0.43,
    },
    bodyItalic: {
      fontFamily: 'SF Pro Text',
      fontWeight: '400' as const,
      fontStyle: 'italic' as const,
      fontSize: 17,
      lineHeight: 22,
      letterSpacing: -0.43,
    },
    bodyEmphasizedItalic: {
      fontFamily: 'SF Pro Text',
      fontWeight: '590' as const,
      fontStyle: 'italic' as const,
      fontSize: 17,
      lineHeight: 22,
      letterSpacing: -0.43,
    },
    
    // Callout
    calloutRegular: {
      fontFamily: 'SF Pro Text',
      fontWeight: '400' as const,
      fontSize: 16,
      lineHeight: 21,
      letterSpacing: -0.31,
    },
    calloutEmphasized: {
      fontFamily: 'SF Pro Text',
      fontWeight: '590' as const,
      fontSize: 16,
      lineHeight: 21,
      letterSpacing: -0.31,
    },
    calloutItalic: {
      fontFamily: 'SF Pro Text',
      fontWeight: '400' as const,
      fontStyle: 'italic' as const,
      fontSize: 16,
      lineHeight: 21,
      letterSpacing: -0.31,
    },
    calloutEmphasizedItalic: {
      fontFamily: 'SF Pro Text',
      fontWeight: '590' as const,
      fontStyle: 'italic' as const,
      fontSize: 16,
      lineHeight: 21,
      letterSpacing: -0.31,
    },
    
    // Subheadline
    subheadlineRegular: {
      fontFamily: 'SF Pro Text',
      fontWeight: '400' as const,
      fontSize: 15,
      lineHeight: 20,
      letterSpacing: -0.23,
    },
    subheadlineEmphasized: {
      fontFamily: 'SF Pro Text',
      fontWeight: '590' as const,
      fontSize: 15,
      lineHeight: 20,
      letterSpacing: -0.23,
    },
    subheadlineItalic: {
      fontFamily: 'SF Pro Text',
      fontWeight: '400' as const,
      fontStyle: 'italic' as const,
      fontSize: 15,
      lineHeight: 20,
      letterSpacing: -0.23,
    },
    subheadlineEmphasizedItalic: {
      fontFamily: 'SF Pro Text',
      fontWeight: '590' as const,
      fontStyle: 'italic' as const,
      fontSize: 15,
      lineHeight: 20,
      letterSpacing: -0.23,
    },
    
    // Footnote
    footnoteRegular: {
      fontFamily: 'SF Pro Text',
      fontWeight: '400' as const,
      fontSize: 13,
      lineHeight: 18,
      letterSpacing: -0.08,
    },
    footnoteEmphasized: {
      fontFamily: 'SF Pro Text',
      fontWeight: '590' as const,
      fontSize: 13,
      lineHeight: 18,
      letterSpacing: -0.08,
    },
    footnoteItalic: {
      fontFamily: 'SF Pro Text',
      fontWeight: '400' as const,
      fontStyle: 'italic' as const,
      fontSize: 13,
      lineHeight: 18,
      letterSpacing: -0.08,
    },
    footnoteEmphasizedItalic: {
      fontFamily: 'SF Pro Text',
      fontWeight: '590' as const,
      fontStyle: 'italic' as const,
      fontSize: 13,
      lineHeight: 18,
      letterSpacing: -0.08,
    },
    
    // Caption 1
    caption1Regular: {
      fontFamily: 'SF Pro Text',
      fontWeight: '400' as const,
      fontSize: 12,
      lineHeight: 16,
      letterSpacing: 0,
    },
    caption1Emphasized: {
      fontFamily: 'SF Pro Text',
      fontWeight: '510' as const,
      fontSize: 12,
      lineHeight: 16,
      letterSpacing: 0,
    },
    caption1Italic: {
      fontFamily: 'SF Pro Text',
      fontWeight: '400' as const,
      fontStyle: 'italic' as const,
      fontSize: 12,
      lineHeight: 16,
      letterSpacing: 0,
    },
    caption1EmphasizedItalic: {
      fontFamily: 'SF Pro Text',
      fontWeight: '508' as const,
      fontStyle: 'italic' as const,
      fontSize: 12,
      lineHeight: 16,
      letterSpacing: 0,
    },
    
    // Caption 2
    caption2Regular: {
      fontFamily: 'SF Pro Text',
      fontWeight: '400' as const,
      fontSize: 11,
      lineHeight: 13,
      letterSpacing: 0.06,
    },
    caption2Emphasized: {
      fontFamily: 'SF Pro Text',
      fontWeight: '590' as const,
      fontSize: 11,
      lineHeight: 13,
      letterSpacing: 0.06,
    },
    caption2Italic: {
      fontFamily: 'SF Pro Text',
      fontWeight: '400' as const,
      fontStyle: 'italic' as const,
      fontSize: 11,
      lineHeight: 13,
      letterSpacing: 0.06,
    },
    caption2EmphasizedItalic: {
      fontFamily: 'SF Pro Text',
      fontWeight: '590' as const,
      fontStyle: 'italic' as const,
      fontSize: 11,
      lineHeight: 13,
      letterSpacing: 0.06,
    },
    
    // Caption 3
    caption3: {
      fontFamily: 'SF Pro Text',
      fontWeight: '400' as const,
      fontSize: 9,
      lineHeight: 13,
      letterSpacing: 0.06,
    },
  },
  
  // Legacy support (can be removed once all components use textStyles)
  fontFamilies: {
    regular: 'SF Pro Text',
    medium: 'SF Pro Text',
    bold: 'SF Pro Display',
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
} as const;

export type Theme = {
  colors: typeof colors;
  typography: typeof typography;
  spacing: typeof spacing;
  radius: typeof radius;
  shadows: typeof shadows;
};

