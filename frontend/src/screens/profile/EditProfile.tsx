import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { useTheme } from '@theme/provider';

export default function EditProfile() {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background, padding: 24 }}>
      <Text style={{ color: colors.text, fontWeight: '700', fontSize: 18 }}>Edit Profile</Text>
      <TextInput placeholder="Display Name" placeholderTextColor={colors.textMuted} style={{ marginTop: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, color: colors.text, borderRadius: 12, padding: 12 }} />
    </View>
  );
}

