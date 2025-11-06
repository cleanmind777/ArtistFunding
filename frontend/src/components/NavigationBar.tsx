import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useTheme } from '@theme/provider';
import Icon from '../assets/Icon';

type Props = {
  title?: string;
  onBack?: () => void;
  right?: React.ReactNode;
};

export default function NavigationBar({ title, onBack, right }: Props) {
  const { colors, spacing } = useTheme();
  return (
    <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.card }}>
      <View style={{ width: 40 }}>
        {onBack && (
          <Pressable onPress={onBack}>
            <Icon name="chevron-left" size={24} color={colors.font.primaryDark} />
          </Pressable>
        )}
      </View>
      <View style={{ flex: 1, alignItems: 'center' }}>
        {!!title && <Text style={{ color: colors.text, fontWeight: '600' }}>{title}</Text>}
      </View>
      <View style={{ width: 40, alignItems: 'flex-end' }}>{right}</View>
    </View>
  );
}

