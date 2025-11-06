import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from '@navigation';
import { ThemeProvider } from '@theme/provider';
import { NotificationProvider } from '@providers/NotificationProvider';
import { TooltipProvider } from '@providers/TooltipProvider';

function AppContainer() {
  return (
    <NavigationContainer theme={DefaultTheme}>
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

