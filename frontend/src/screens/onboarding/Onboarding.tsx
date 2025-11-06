import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@theme/provider';
import { useTooltip } from '@providers/TooltipProvider';

export default function Onboarding() {
  const { colors, spacing, radius } = useTheme();
  const { start } = useTooltip();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Onboarding</Text>
      <Text style={{ color: colors.textMuted, marginTop: 8 }}>7 quick steps tailored for you.</Text>
      <Pressable onPress={() => start('Home')} style={{ backgroundColor: colors.primary, padding: spacing.md, borderRadius: radius.md, marginTop: spacing.lg }}>
        <Text style={{ color: '#fff', textAlign: 'center', fontWeight: '600' }}>Finish</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: '700' }
});

