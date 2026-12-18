import React from 'react';
import {Linking} from 'react-native';
import {
  NavigationContainer,
  DarkTheme,
  DefaultTheme,
  useNavigationContainerRef,
} from '@react-navigation/native';
import {observer} from 'mobx-react-lite';

import {authStore} from '../stores/AuthStore';
import {settingsStore} from '../stores/SettingsStore';
import {colors} from '../theme/globalStyles';
import {RootStackParamList} from './types';
import {workouts} from '../data/workouts';

import InitScreen from '../screens/Init/InitScreen';
import PublicStack from './PublicStack';
import PrivateStack from './PrivateStack';

const RootNavigator = observer(function RootNavigator() {
  const navigationRef =
    useNavigationContainerRef<RootStackParamList>();

  const pendingWorkout = React.useRef<string | null>(null);

  const isAuthenticated = authStore.isAuthenticated;
  const isLoading = authStore.isLoading;

  const openPendingWorkout = React.useCallback(() => {
    if (
      authStore.isLoading ||
      !authStore.isAuthenticated ||
      !navigationRef.isReady()
    ) {
      return;
    }

    if (
      !navigationRef.getRootState()
        ?.routeNames.includes('WorkoutDetails')
    ) {
      return;
    }

    const workoutId = pendingWorkout.current;

    if (!workoutId) {
      return;
    }

    pendingWorkout.current = null;

    navigationRef.navigate('WorkoutDetails', {
      workoutId,
    });
  }, [navigationRef]);

  React.useEffect(() => {
    let active = true;
    let receivedEvent = false;

    function handleURL(url: string | null | undefined) {
      if (!url) {
        return;
      }

      const match = /^pulse:\/\/workout\/([0-9]+)\/?$/i.exec(url);

      if (!match) {
        return;
      }

      const workoutId = match[1];

      if (!workouts.some(item => item.id === workoutId)) {
        return;
      }

      pendingWorkout.current = workoutId;
      openPendingWorkout();
    }

    const subscription = Linking.addEventListener(
      'url',
      ({url}) => {
        receivedEvent = true;
        handleURL(url);
      },
    );

    Linking.getInitialURL()
      .then(url => {
        if (active && !receivedEvent) {
          handleURL(url);
        }
      })
      .catch(error => {
        console.warn('Deep link error:', error);
      });

    return () => {
      active = false;
      subscription.remove();
    };
  }, [openPendingWorkout]);

  React.useEffect(() => {
    openPendingWorkout();
  }, [isAuthenticated, isLoading, openPendingWorkout]);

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

  if (isLoading) {
    return <InitScreen />;
  }

  return (
    <NavigationContainer
      ref={navigationRef}
      theme={theme}
      onReady={openPendingWorkout}
      onStateChange={openPendingWorkout}>
      {isAuthenticated ? (
        <PrivateStack />
      ) : (
        <PublicStack />
      )}
    </NavigationContainer>
  );
});

export default RootNavigator;
