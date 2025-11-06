import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from '@navigation';
import { ThemeProvider, useThemeColorScheme } from '@theme/provider';
import { NotificationProvider } from '@providers/NotificationProvider';
import { TooltipProvider } from '@providers/TooltipProvider';

function AppContainer() {
  const colorScheme = useThemeColorScheme();
  return (
    <NavigationContainer theme={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <RootNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <NotificationProvider>
          <TooltipProvider>
            <AppContainer />
          </TooltipProvider>
        </NotificationProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

