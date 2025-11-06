import React from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@theme/provider';

export default function SignIn() {
  const { colors, spacing, radius } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }] }>
      <Text style={[styles.title, { color: colors.text }]}>Sign In</Text>
      <TextInput placeholder="Email" placeholderTextColor={colors.textMuted} style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]} />
      <TextInput placeholder="Password" secureTextEntry placeholderTextColor={colors.textMuted} style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]} />
      <Pressable style={{ backgroundColor: colors.primary, padding: spacing.md, borderRadius: radius.md }}>
        <Text style={{ color: '#fff', textAlign: 'center', fontWeight: '600' }}>Continue</Text>
      </Pressable>
      <View style={{ height: spacing.lg }} />
      <Pressable style={{ padding: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md }}>
        <Text style={{ color: colors.text, textAlign: 'center' }}>Continue with Apple</Text>
      </Pressable>
      <View style={{ height: spacing.sm }} />
      <Pressable style={{ padding: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md }}>
        <Text style={{ color: colors.text, textAlign: 'center' }}>Continue with Google</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  input: { borderWidth: 1, borderRadius: 12, padding: 12 }
});

