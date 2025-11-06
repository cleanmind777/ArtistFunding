import React, { createContext, useContext, useMemo, useRef, useState } from 'react';
import { Dimensions, Modal, Pressable, Text, View } from 'react-native';
import { useTheme } from '@theme/provider';

type Step = {
  key: string; // unique per screen
  message: string;
  position: { x: number; y: number; width: number; height: number } | null; // from measure
};

type TooltipCtx = {
  registerStep: (screen: string, step: Omit<Step, 'position'>) => void;
  setStepPosition: (screen: string, key: string, position: Step['position']) => void;
  start: (screen: string) => void;
  next: () => void;
  stop: () => void;
  active: boolean;
  current?: Step | null;
};

const Ctx = createContext<TooltipCtx | undefined>(undefined);

export const TooltipProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const { colors, radius, spacing } = useTheme();
  const stepsRef = useRef<Record<string, Step[]>>({});
  const [screen, setScreen] = useState<string | null>(null);
  const [index, setIndex] = useState(0);

  const active = screen !== null;
  const current = active ? stepsRef.current[screen!]?.[index] : null;

  const registerStep: TooltipCtx['registerStep'] = (scr, step) => {
    const list = stepsRef.current[scr] ?? [];
    if (!list.find(s => s.key === step.key)) {
      stepsRef.current[scr] = [...list, { ...step, position: null }];
    }
  };

  const setStepPosition: TooltipCtx['setStepPosition'] = (scr, key, position) => {
    const list = stepsRef.current[scr] ?? [];
    stepsRef.current[scr] = list.map(s => (s.key === key ? { ...s, position } : s));
  };

  const start: TooltipCtx['start'] = scr => {
    setScreen(scr);
    setIndex(0);
  };

  const stop = () => {
    setScreen(null);
    setIndex(0);
  };

  const next = () => {
    if (!screen) return;
    const list = stepsRef.current[screen] ?? [];
    const nextIdx = index + 1;
    if (nextIdx >= list.length) stop();
    else setIndex(nextIdx);
  };

  const value = useMemo(() => ({ registerStep, setStepPosition, start, next, stop, active, current }), [active, current]);

  const { width: W, height: H } = Dimensions.get('window');

  return (
    <Ctx.Provider value={value}>
      {children}
      <Modal visible={active} transparent animationType="fade" onRequestClose={stop}>
        <Pressable style={{ flex: 1, backgroundColor: colors.overlay }} onPress={next}>
          {!!current?.position && (
            <View
              pointerEvents="none"
              style={{
                position: 'absolute',
                left: current.position.x,
                top: current.position.y,
                width: current.position.width,
                height: current.position.height,
                borderRadius: radius.md,
                borderWidth: 2,
                borderColor: colors.primary
              }}
            />
          )}
          {current && (
            <View
              style={{
                position: 'absolute',
                left: spacing.lg,
                right: spacing.lg,
                bottom: spacing.xl,
                backgroundColor: colors.card,
                padding: spacing.md,
                borderRadius: radius.md,
                borderWidth: 1,
                borderColor: colors.border
              }}
            >
              <Text style={{ color: colors.text }}>{current.message}</Text>
              <Text style={{ color: colors.textMuted, marginTop: 8 }}>(Tap anywhere to continue)</Text>
            </View>
          )}
        </Pressable>
      </Modal>
    </Ctx.Provider>
  );
};

export function useTooltip() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useTooltip must be used within TooltipProvider');
  return ctx;
}

export function useCoachMarkRef(
  screen: string,
  key: string,
  message: string
) {
  const { registerStep, setStepPosition } = useTooltip();
  const ref = React.useRef<View | null>(null);
  React.useEffect(() => {
    registerStep(screen, { key, message });
  }, [registerStep, screen, key, message]);

  const onLayout = () => {
    if (!ref.current) return;
    ref.current.measure((x, y, width, height, pageX, pageY) => {
      setStepPosition(screen, key, { x: pageX, y: pageY, width, height });
    });
  };

  return { ref, onLayout } as const;
}

