import React from 'react';
import { StatusBar } from 'react-native';
import { useTheme } from '@theme/provider';

export default function AppStatusBar() {
  const { scheme } = useTheme();
  return <StatusBar barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'} />;
}

