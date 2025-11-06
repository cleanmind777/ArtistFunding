import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@theme/provider';

type Notification = {
  id: number;
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error';
};

type Ctx = {
  notify: (message: string, type?: Notification['type']) => void;
};

const NotificationContext = createContext<Ctx | undefined>(undefined);

export const NotificationProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const { colors, spacing, radius } = useTheme();
  const [current, setCurrent] = useState<Notification | null>(null);
  const y = useRef(new Animated.Value(-80)).current;
  const counter = useRef(0);

  const notify = useCallback((message: string, type: Notification['type'] = 'info') => {
    const id = ++counter.current;
    const next: Notification = { id, message, type };
    setCurrent(next);
    Animated.sequence([
      Animated.timing(y, { toValue: 0, duration: 200, useNativeDriver: true }),
      Animated.delay(2000),
      Animated.timing(y, { toValue: -80, duration: 200, useNativeDriver: true })
    ]).start(() => setCurrent(null));
  }, [y]);

  const value = useMemo(() => ({ notify }), [notify]);

  const bg = current?.type === 'success'
    ? colors.success
    : current?.type === 'warning'
    ? colors.warning
    : current?.type === 'error'
    ? colors.danger
    : colors.accent;

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <Animated.View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: spacing.md,
          right: spacing.md,
          top: spacing.lg,
          transform: [{ translateY: y }]
        }}
      >
        {current && (
          <View style={[styles.container, { backgroundColor: bg, borderRadius: radius.md }] }>
            <Text style={[styles.text, { color: '#fff' }]}>{current.message}</Text>
          </View>
        )}
      </Animated.View>
    </NotificationContext.Provider>
  );
};

export function useNotify() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotify must be used within NotificationProvider');
  return ctx.notify;
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 16
  },
  text: {
    fontWeight: '600'
  }
});

