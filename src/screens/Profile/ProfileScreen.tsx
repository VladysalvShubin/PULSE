import React, {useState} from 'react';
import {
  Text,
  View,
  Pressable,
  Switch,
  ScrollView,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {observer} from 'mobx-react-lite';
import {showMessage} from 'react-native-flash-message';

import {authStore} from '../../stores/AuthStore';
import {settingsStore} from '../../stores/SettingsStore';
import {biometricService} from '../../services/biometrics';
import {appConfig} from '../../services/config';
import {colors, globalStyles} from '../../theme/globalStyles';

const ProfileScreen = observer(function ProfileScreen() {
  const [busy, setBusy] = useState(false);

  async function handleBiometrics() {
    try {
      const result =
        await biometricService.checkAvailability();

      if (!result.available) {
        showMessage({
          message: 'Biometrics unavailable',
          type: 'warning',
        });
        return;
      }

      const success =
        await biometricService.authenticate();

      showMessage({
        message: success
          ? 'Identity confirmed'
          : 'Verification cancelled',
        type: success ? 'success' : 'warning',
      });
    } catch {
      showMessage({
        message: 'Biometric verification failed',
        type: 'danger',
      });
    }
  }

  async function handleLogout() {
    try {
      await authStore.logout();

      showMessage({
        message: 'Signed out successfully',
        type: 'success',
      });
    } catch {
      showMessage({
        message: 'Sign out failed',
        type: 'danger',
      });
    }
  }

  async function updateSetting(
    action: () => Promise<void>,
  ) {
    setBusy(true);

    try {
      await action();

      showMessage({
        message: 'Preference saved',
        type: 'success',
      });
    } catch {
      showMessage({
        message: 'Could not save preference',
        type: 'danger',
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={globalStyles.screen}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: 20,
        }}
        showsVerticalScrollIndicator={false}>

        <Text style={globalStyles.heading}>Profile</Text>

        <View style={globalStyles.card}>
          <Text style={globalStyles.text}>
            {authStore.session?.name}
          </Text>

          <Text style={globalStyles.secondary}>
            {authStore.session?.email}
          </Text>
        </View>

        <Pressable
          style={globalStyles.card}
          onPress={handleBiometrics}>
          <Text style={globalStyles.text}>
            Biometric verification
          </Text>
          <Text style={globalStyles.secondary}>
            Test Face ID or Touch ID
          </Text>
        </Pressable>

        <Pressable
          style={globalStyles.card}
          disabled={busy}
          onPress={() =>
            updateSetting(() =>
              settingsStore.toggleTheme(),
            )
          }>
          <Text style={globalStyles.text}>
            Theme preference
          </Text>
          <Text style={globalStyles.secondary}>
            {settingsStore.theme}
          </Text>
        </Pressable>

        <View style={globalStyles.card}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <Text style={globalStyles.text}>
              Notifications
            </Text>

            <Switch
              disabled={busy}
              value={settingsStore.notificationsEnabled}
              onValueChange={() =>
                updateSetting(() =>
                  settingsStore.toggleNotifications(),
                )
              }
              trackColor={{
                false: colors.border,
                true: colors.primary,
              }}
            />
          </View>
        </View>

        <View style={globalStyles.card}>
          <Text style={globalStyles.text}>
            {appConfig.name} {appConfig.version}
          </Text>
          <Text style={globalStyles.secondary}>
            Environment: {appConfig.environment}
          </Text>
          <Text style={globalStyles.secondary}>
            API: {appConfig.apiUrl}
          </Text>
        </View>

        <Pressable
          onPress={handleLogout}
          style={[
            globalStyles.card,
            {borderWidth: 1, borderColor: '#EF4444'},
          ]}>
          <Text
            style={{
              color: '#EF4444',
              textAlign: 'center',
              fontWeight: 'bold',
            }}>
            Sign out
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
});

export default ProfileScreen;