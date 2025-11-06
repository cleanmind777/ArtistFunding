import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@theme/provider';

type Props = { value: number; height?: number };

export default function ProgressBar({ value, height = 8 }: Props) {
  const { colors, radius } = useTheme();
  const pct = Math.min(100, Math.max(0, value));
  return (
    <View style={{ height, backgroundColor: colors.surface, borderRadius: radius.pill, overflow: 'hidden', borderWidth: 1, borderColor: colors.border }}>
      <View style={{ width: `${pct}%`, backgroundColor: colors.primary, flex: 1 }} />
    </View>
  );
}

