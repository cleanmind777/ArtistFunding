import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@theme/provider';

export default function CompetitionHowItWorks() {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background, padding: 24 }}>
      <Text style={{ color: colors.text, fontWeight: '700', fontSize: 18 }}>How it works</Text>
      <Text style={{ color: colors.textMuted, marginTop: 8 }}>Explain rules and flow.</Text>
    </View>
  );
}

