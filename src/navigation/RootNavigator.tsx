import React from 'react';
import {
  NavigationContainer,
  DarkTheme,
} from '@react-navigation/native';
import {observer} from 'mobx-react-lite';
import {authStore} from '../stores/AuthStore';
import {colors} from '../theme/globalStyles';
import InitScreen from '../screens/Init/InitScreen';
import PublicStack from './PublicStack';
import PrivateStack from './PrivateStack';

const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.background,
    text: colors.text,
    border: colors.border,
  },
};

const RootNavigator = observer(function RootNavigator() {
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