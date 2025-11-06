import React from 'react';
import { Text } from 'react-native';
// Placeholder icon component; swap with react-native-svg or vector-icons as needed

type Props = { name?: string; size?: number; color?: string };

export default function Icon({ name = '★', size = 18, color = '#000' }: Props) {
  return <Text style={{ fontSize: size, color }}>{name}</Text>;
}

