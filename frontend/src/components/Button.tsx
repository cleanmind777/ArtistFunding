import React from 'react';
import { Pressable, Text, ViewStyle, StyleProp, ActivityIndicator } from 'react-native';
import { useTheme } from '@theme/provider';

type Props = {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export default function Button({ title, onPress, variant = 'primary', disabled, loading, style }: Props) {
  const { colors, spacing, radius } = useTheme();
  const bg = variant === 'primary' ? colors.primary : variant === 'secondary' ? colors.secondary : 'transparent';
  const borderWidth = variant === 'ghost' ? 1 : 0;
  const textColor = variant === 'secondary' ? '#000' : variant === 'ghost' ? colors.text : '#fff';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={[{ backgroundColor: bg, padding: spacing.md, borderRadius: radius.md, borderWidth, borderColor: colors.border, opacity: disabled ? 0.5 : 1 }, style]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={{ color: textColor, textAlign: 'center', fontWeight: '600' }}>{title}</Text>
      )}
    </Pressable>
  );
}

