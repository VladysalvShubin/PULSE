import React from 'react';
import {
  NavigationContainer,
  DarkTheme,
  DefaultTheme,
} from '@react-navigation/native';
import {observer} from 'mobx-react-lite';

import {authStore} from '../stores/AuthStore';
import {settingsStore} from '../stores/SettingsStore';
import {colors} from '../theme/globalStyles';
import InitScreen from '../screens/Init/InitScreen';
import PublicStack from './PublicStack';
import PrivateStack from './PrivateStack';

const RootNavigator = observer(function RootNavigator() {
  const baseTheme =
    settingsStore.theme === 'dark'
      ? DarkTheme
      : DefaultTheme;

  const theme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.background,
      text: colors.text,
      border: colors.border,
    },
  };

  if (authStore.isLoading) {
    return <InitScreen />;
  }

  return (
    <NavigationContainer theme={theme}>
      {authStore.isAuthenticated ? (
        <PrivateStack />
      ) : (
        <PublicStack />
      )}
    </NavigationContainer>
  );
});

export default RootNavigator;