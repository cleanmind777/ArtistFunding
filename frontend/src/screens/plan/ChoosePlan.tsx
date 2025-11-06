import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@theme/provider';

export default function ChoosePlan() {
  const { colors, spacing, radius } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }] }>
      <Text style={[styles.title, { color: colors.text }]}>Choose Your Plan</Text>
      <View style={[styles.card, { borderColor: colors.border, backgroundColor: colors.card }]}>
        <Text style={{ color: colors.text, fontWeight: '600' }}>Free</Text>
        <Text style={{ color: colors.textMuted, marginTop: 4 }}>$0 / mo</Text>
        <Pressable style={{ backgroundColor: colors.primary, padding: spacing.sm, borderRadius: radius.md, marginTop: spacing.md }}>
          <Text style={{ color: '#fff', textAlign: 'center' }}>Select</Text>
        </Pressable>
      </View>
      <View style={[styles.card, { borderColor: colors.border, backgroundColor: colors.card }]}>
        <Text style={{ color: colors.text, fontWeight: '600' }}>Pro</Text>
        <Text style={{ color: colors.textMuted, marginTop: 4 }}>$9.99 / mo</Text>
        <Pressable style={{ backgroundColor: colors.secondary, padding: spacing.sm, borderRadius: radius.md, marginTop: spacing.md }}>
          <Text style={{ color: '#000', textAlign: 'center' }}>Select</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 16 },
  title: { fontSize: 22, fontWeight: '700' },
  card: { borderWidth: 1, borderRadius: 12, padding: 16 }
});

