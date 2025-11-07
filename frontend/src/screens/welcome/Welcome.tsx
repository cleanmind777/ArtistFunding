import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@theme/provider';
import { useTooltip, useCoachMarkRef } from '@providers/TooltipProvider';
import NavigationBar from '../../components/NavigationBar';

export default function Welcome() {
  const { colors, spacing, radius } = useTheme();
  const { start } = useTooltip();
  const cta = useCoachMarkRef('Welcome', 'get-started', 'Click here to start onboarding.');
  return (
    <View style={[styles.container, { backgroundColor: colors.background }] }>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>MariNation</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>Welcome! Let's get you set up.</Text>
        <Pressable
          ref={cta.ref}
          onLayout={cta.onLayout}
          onPress={() => start('Onboarding')}
          style={{ backgroundColor: colors.primary, padding: spacing.md, borderRadius: radius.md, marginTop: spacing.lg }}
        >
          <Text style={{ color: '#fff', textAlign: 'center', fontWeight: '600' }}>Get Started</Text>
        </Pressable>
      </View>
      <NavigationBar title="Welcome" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 28, fontWeight: '700' },
  subtitle: { marginTop: 8, fontSize: 16 }
});

