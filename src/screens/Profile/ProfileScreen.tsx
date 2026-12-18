import WorkoutNotifications from '../../components/WorkoutNotifications';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/types';
import React, {useEffect, useState} from 'react';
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
import {useNetInfo} from '@react-native-community/netinfo';

import {authStore} from '../../stores/AuthStore';
import {settingsStore} from '../../stores/SettingsStore';
import {biometricService} from '../../services/biometrics';
import {appConfig} from '../../services/config';
import {deviceService} from '../../services/device';
import {colors, globalStyles} from '../../theme/globalStyles';

type DeviceData = Awaited<
  ReturnType<typeof deviceService.getInfo>
>;

const ProfileScreen = observer(function ProfileScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [busy, setBusy] = useState(false);
  const [device, setDevice] = useState<DeviceData | null>(null);
  const [deviceError, setDeviceError] = useState(false);

  const netInfo = useNetInfo();

  useEffect(() => {
    let active = true;

    deviceService.getInfo()
      .then(info => {
        if (active) {
          setDevice(info);
        }
      })
      .catch(() => {
        if (active) {
          setDeviceError(true);
        }
      });

    return () => {
      active = false;
    };
  }, []);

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

  const connectionStatus =
    netInfo.isConnected === null
      ? 'Checking...'
      : netInfo.isConnected
        ? 'Connected'
        : 'Disconnected';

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
            Network connection
          </Text>

          <Text
            style={{
              color: netInfo.isConnected
                ? colors.primary
                : colors.secondary,
              fontSize: 20,
              marginVertical: 8,
            }}>
            {connectionStatus}
          </Text>

          <Text style={globalStyles.secondary}>
            Type: {netInfo.type}
          </Text>

          <Text style={globalStyles.secondary}>
            Internet: {
              netInfo.isInternetReachable === null
                ? 'Checking...'
                : netInfo.isInternetReachable
                  ? 'Available'
                  : 'Unavailable'
            }
          </Text>
        </View>

        <View style={globalStyles.card}>
          <Text style={[
            globalStyles.text,
            {marginBottom: 8},
          ]}>
            Device information
          </Text>

          {device ? (
            <>
              <Text style={globalStyles.secondary}>
                Brand: {device.brand}
              </Text>
              <Text style={globalStyles.secondary}>
                Model: {device.model}
              </Text>
              <Text style={globalStyles.secondary}>
                OS: {device.systemName} {device.systemVersion}
              </Text>
              <Text style={globalStyles.secondary}>
                App version: {device.appVersion}
              </Text>
              <Text style={globalStyles.secondary}>
                Build: {device.buildNumber}
              </Text>
              <Text style={globalStyles.secondary}>
                Simulator: {device.isEmulator ? 'Yes' : 'No'}
              </Text>
              <Text style={globalStyles.secondary}>
                Battery: {
                  device.batteryLevel >= 0
                    ? `${Math.round(device.batteryLevel * 100)}%`
                    : 'Unavailable'
                }
              </Text>
            </>
          ) : (
            <Text style={globalStyles.secondary}>
              {deviceError
                ? 'Device information unavailable'
                : 'Loading device information...'}
            </Text>
          )}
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
          style={globalStyles.card}
          onPress={() => navigation.navigate('Contacts')}>
          <Text style={globalStyles.text}>
            Invite friends
          </Text>
          <Text style={globalStyles.secondary}>
            Find contacts and share an invitation
          </Text>
        </Pressable>

        <WorkoutNotifications />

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