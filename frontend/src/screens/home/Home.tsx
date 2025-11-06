import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@theme/provider';
import { useNotify } from '@providers/NotificationProvider';
import { useCoachMarkRef, useTooltip } from '@providers/TooltipProvider';

export default function Home() {
  const { colors, spacing, radius } = useTheme();
  const notify = useNotify();
  const { start } = useTooltip();
  const newProject = useCoachMarkRef('Home', 'create-project', 'Click here to create a new project.');
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Home</Text>
      <Pressable
        ref={newProject.ref}
        onLayout={newProject.onLayout}
        onPress={() => notify('This would create a new project', 'success')}
        style={{ backgroundColor: colors.primary, padding: spacing.md, borderRadius: radius.md, marginTop: spacing.lg }}
      >
        <Text style={{ color: '#fff', textAlign: 'center', fontWeight: '600' }}>New Project</Text>
      </Pressable>
      <Pressable onPress={() => start('Home')} style={{ marginTop: spacing.md }}>
        <Text style={{ color: colors.textMuted }}>Show tips</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  title: { fontSize: 22, fontWeight: '700' }
});

