import React from 'react';
import { TextInput, View, Pressable, Text } from 'react-native';
import { useTheme } from '@theme/provider';

type Props = {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
};

export default function NumberInput({ value, onChange, min = 0, max = Number.MAX_SAFE_INTEGER, step = 1 }: Props) {
  const { colors, radius, spacing } = useTheme();
  const borderColor = colors.border as string;
  const dec = () => onChange(Math.max(min, value - step));
  const inc = () => onChange(Math.min(max, value + step));
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Pressable onPress={dec} style={{ padding: spacing.sm, borderWidth: 1, borderColor, borderTopLeftRadius: radius.md, borderBottomLeftRadius: radius.md, backgroundColor: colors.surface }}>
        <Text style={{ color: colors.text }}>-</Text>
      </Pressable>
      <TextInput
        keyboardType="number-pad"
        value={String(value)}
        onChangeText={t => onChange(Number(t) || 0)}
        style={{ paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderTopWidth: 1, borderBottomWidth: 1, borderColor, color: colors.text, backgroundColor: colors.surface, minWidth: 64, textAlign: 'center' }}
      />
      <Pressable onPress={inc} style={{ padding: spacing.sm, borderWidth: 1, borderColor, borderTopRightRadius: radius.md, borderBottomRightRadius: radius.md, backgroundColor: colors.surface }}>
        <Text style={{ color: colors.text }}>+</Text>
      </Pressable>
    </View>
  );
}

