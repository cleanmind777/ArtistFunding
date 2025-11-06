import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useTheme } from '@theme/provider';

export default function PrivacyPolicy() {
  const { colors } = useTheme();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 24 }}>
      <Text style={{ color: colors.text, fontWeight: '700', fontSize: 18 }}>Privacy Policy</Text>
      <Text style={{ color: colors.textMuted, marginTop: 12 }}>Your privacy policy content goes here.</Text>
    </ScrollView>
  );
}

