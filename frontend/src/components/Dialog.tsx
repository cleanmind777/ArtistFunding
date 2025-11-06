import React from 'react';
import { Modal, View, Text } from 'react-native';
import { useTheme } from '@theme/provider';
import Button from './Button';

type Props = {
  visible: boolean;
  title: string;
  message?: string;
  onClose: () => void;
  onConfirm?: () => void;
  confirmText?: string;
  cancelText?: string;
};

export default function Dialog({ visible, title, message, onClose, onConfirm, confirmText = 'OK', cancelText = 'Cancel' }: Props) {
  const { colors, spacing, radius } = useTheme();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: colors.overlay, alignItems: 'center', justifyContent: 'center', padding: spacing.lg }}>
        <View style={{ backgroundColor: colors.card, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: spacing.md, width: '100%' }}>
          <Text style={{ color: colors.text, fontWeight: '700', fontSize: 18 }}>{title}</Text>
          {!!message && <Text style={{ color: colors.textMuted, marginTop: 8 }}>{message}</Text>}
          <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.lg }}>
            <Button title={cancelText} variant="ghost" onPress={onClose} style={{ flex: 1 }} />
            {onConfirm && <Button title={confirmText} onPress={onConfirm} style={{ flex: 1 }} />}
          </View>
        </View>
      </View>
    </Modal>
  );
}

