import React from 'react';
import { Pressable, Text, ViewStyle, StyleProp, ActivityIndicator, TextStyle, View } from 'react-native';
import { useTheme } from '@theme/provider';

type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger';
type ButtonSize = 'small' | 'medium' | 'large';

type Props = {
  title: string;
  subtitle?: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  selected?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

// Button styles configuration based on Figma design
const getButtonStyles = (variant: ButtonVariant, size: ButtonSize, colors: any, typography: any) => {
  // Button sizes from Figma
  const sizes = {
    small: {
      height: 46,
      paddingVertical: 12,
      paddingHorizontal: 24,
    },
    medium: {
      height: 46,
      paddingVertical: 12,
      paddingHorizontal: 24,
    },
    large: {
      height: 60,
      paddingVertical: 18,
      paddingHorizontal: 32,
    },
  };

  const sizeConfig = sizes[size];
  
  // Button variants from Figma
  const variants: Record<ButtonVariant, { default: any; selected?: any; disabled: any }> = {
    primary: {
      default: {
        backgroundColor: colors.accent.primary, // #FFAE42
        borderColor: colors.accent.primary,
        borderWidth: 0,
        textColor: colors.font.primaryLight, // White text
      },
      selected: {
        backgroundColor: colors.accent.primary,
        borderColor: colors.accent.primary,
        borderWidth: 0,
        textColor: colors.font.primaryLight,
      },
      disabled: {
        backgroundColor: colors.bg.surfaceDark, // #38383A
        borderColor: colors.bg.surfaceDark,
        borderWidth: 0,
        textColor: colors.font.primaryDark, // Dark text on disabled
      },
    },
    secondary: {
      default: {
        backgroundColor: colors.accent.primary, // #FFAE42
        borderColor: colors.accent.primary,
        borderWidth: 0,
        textColor: colors.font.primaryLight, // White text
      },
      disabled: {
        backgroundColor: colors.bg.surfaceDark, // #38383A
        borderColor: colors.bg.surfaceDark,
        borderWidth: 0,
        textColor: colors.font.primaryDark, // Dark text on disabled
      },
    },
    success: {
      default: {
        backgroundColor: colors.accent.success, // Green
        borderColor: colors.accent.success,
        borderWidth: 0,
        textColor: colors.font.primaryLight, // White text
      },
      disabled: {
        backgroundColor: colors.bg.surfaceDark, // #38383A
        borderColor: colors.bg.surfaceDark,
        borderWidth: 0,
        textColor: colors.font.primaryDark,
      },
    },
    danger: {
      default: {
        backgroundColor: colors.accent.error, // Red
        borderColor: colors.accent.error,
        borderWidth: 0,
        textColor: colors.font.primaryLight, // White text
      },
      disabled: {
        backgroundColor: colors.bg.surfaceDark, // #38383A
        borderColor: colors.bg.surfaceDark,
        borderWidth: 0,
        textColor: colors.font.primaryDark,
      },
    },
  };

  return {
    size: sizeConfig,
    variant: variants[variant],
  };
};

export default function Button({ 
  title, 
  subtitle,
  onPress, 
  variant = 'primary', 
  size = 'large',
  disabled = false,
  selected = false,
  loading = false, 
  style,
  textStyle 
}: Props) {
  const { colors, spacing, typography: themeTypography } = useTheme();
  const buttonStyles = getButtonStyles(variant, size, colors, themeTypography);
  
  // Determine button state
  const state = disabled ? 'disabled' : (selected ? 'selected' : 'default');
  const variantStyle = buttonStyles.variant[state] || buttonStyles.variant.default;
  
  // Border radius from Figma: 29px (pill-like)
  const borderRadius = 29;
  
  const baseStyle: ViewStyle = {
    backgroundColor: variantStyle.backgroundColor,
    borderColor: variantStyle.borderColor,
    borderWidth: variantStyle.borderWidth,
    paddingVertical: buttonStyles.size.paddingVertical,
    paddingHorizontal: buttonStyles.size.paddingHorizontal,
    borderRadius: borderRadius,
    height: buttonStyles.size.height,
    minHeight: buttonStyles.size.height,
    alignItems: 'center',
    justifyContent: 'center',
  };

  const textColor = variantStyle.textColor;

  // Text styles from Figma
  // Regular buttons: Title2/Emphasized (22px)
  // Title + Subtitle: Headline/Regular (17px) for title, Caption1/Regular (12px) for subtitle
  const titleTextStyle = subtitle 
    ? themeTypography.textStyles.headlineRegular // 17px for title when subtitle exists
    : themeTypography.textStyles.title2Emphasized; // 22px for regular buttons

  const subtitleTextStyle = themeTypography.textStyles.caption1Regular; // 12px
  
  // Convert fontWeight to valid React Native values
  const getFontWeight = (weight: string | undefined): TextStyle['fontWeight'] => {
    if (!weight) return '400';
    if (weight === '590') return '600'; // Semibold equivalent
    // Type assertion for valid React Native fontWeight values
    return weight as TextStyle['fontWeight'];
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        baseStyle,
        pressed && !disabled && {
          opacity: 0.9,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} size="small" />
      ) : subtitle ? (
        // Title + Subtitle layout
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          <Text 
            style={[
              {
                color: textColor,
                textAlign: 'center',
                fontFamily: titleTextStyle.fontFamily,
                fontWeight: getFontWeight(titleTextStyle.fontWeight),
                fontSize: titleTextStyle.fontSize,
                lineHeight: titleTextStyle.lineHeight,
                letterSpacing: titleTextStyle.letterSpacing,
              },
              textStyle,
            ]}
          >
            {title}
          </Text>
          <Text 
            style={[
              {
                color: textColor,
                textAlign: 'center',
                fontFamily: subtitleTextStyle.fontFamily,
                fontWeight: getFontWeight(subtitleTextStyle.fontWeight),
                fontSize: subtitleTextStyle.fontSize,
                lineHeight: subtitleTextStyle.lineHeight,
                letterSpacing: subtitleTextStyle.letterSpacing,
                marginTop: 2,
              },
            ]}
          >
            {subtitle}
          </Text>
        </View>
      ) : (
        // Single title layout
        <Text 
          style={[
            {
              color: textColor,
              textAlign: 'center',
              fontFamily: titleTextStyle.fontFamily,
              fontWeight: getFontWeight(titleTextStyle.fontWeight),
              fontSize: titleTextStyle.fontSize,
              lineHeight: titleTextStyle.lineHeight,
              letterSpacing: titleTextStyle.letterSpacing,
            },
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}

