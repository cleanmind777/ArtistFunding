import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@theme/provider';

export default function Leaderboard() {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background, padding: 24 }}>
      <Text style={{ color: colors.text, fontWeight: '700', fontSize: 18 }}>Leaderboard</Text>
      <Text style={{ color: colors.textMuted, marginTop: 8 }}>Top performers and rankings.</Text>
    </View>
  );
}

