import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useTheme } from '@theme/provider';

export default function Profile() {
  const { colors, spacing, radius } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background, padding: 24 }}>
      <Text style={{ color: colors.text, fontWeight: '700', fontSize: 20 }}>My Profile</Text>
      <Pressable style={{ marginTop: spacing.md, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }}>
        <Text style={{ color: colors.text }}>Edit Profile</Text>
      </Pressable>
      <Pressable style={{ marginTop: spacing.sm, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }}>
        <Text style={{ color: colors.text }}>Notifications</Text>
      </Pressable>
      <Pressable style={{ marginTop: spacing.sm, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }}>
        <Text style={{ color: colors.text }}>Privacy Policy</Text>
      </Pressable>
    </View>
  );
}

