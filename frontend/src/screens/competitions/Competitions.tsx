import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@theme/provider';

export default function Competitions() {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background, padding: 24 }}>
      <Text style={{ color: colors.text, fontWeight: '700', fontSize: 18 }}>Competitions</Text>
      <Text style={{ color: colors.textMuted, marginTop: 8 }}>Browse active competitions.</Text>
    </View>
  );
}

