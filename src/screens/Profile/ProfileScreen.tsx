import {useTranslation} from 'react-i18next';
import {languages} from '../../localization/i18n';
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
  const {t, i18n} = useTranslation();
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
          message: t("Biometrics unavailable"),
          type: 'warning',
        });
        return;
      }

      const success =
        await biometricService.authenticate();

      showMessage({
        message: success
          ? t("Identity confirmed")
          : t("Verification cancelled"),
        type: success ? 'success' : 'warning',
      });
    } catch {
      showMessage({
        message: t("Biometric verification failed"),
        type: 'danger',
      });
    }
  }

  async function handleLogout() {
    try {
      await authStore.logout();

      showMessage({
        message: t("Signed out successfully"),
        type: 'success',
      });
    } catch {
      showMessage({
        message: t("Sign out failed"),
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
        message: i18n.t('preferenceSaved'),
        type: 'success',
      });
    } catch {
      showMessage({
        message: t("Could not save preference"),
        type: 'danger',
      });
    } finally {
      setBusy(false);
    }
  }

  const connectionStatus =
    netInfo.isConnected === null
      ? t("Checking...")
      : netInfo.isConnected
        ? t("Connected")
        : t("Disconnected");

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

        <Text style={globalStyles.heading}>{t('profile')}</Text>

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
            {t("Biometric verification")}
          </Text>
          <Text style={globalStyles.secondary}>
            {t("Test Face ID or Touch ID")}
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
            {t('theme')}
          </Text>
          <Text style={globalStyles.secondary}>
            {t(settingsStore.theme)}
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
              {t('notifications')}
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
            {t("Network connection")}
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
            {t("Type:")} {t(netInfo.type, {defaultValue: netInfo.type})}
          </Text>

          <Text style={globalStyles.secondary}>
            {t("Internet:")} {
              netInfo.isInternetReachable === null
                ? t("Checking...")
                : netInfo.isInternetReachable
                  ? t("Available")
                  : t("Unavailable")
            }
          </Text>
        </View>

        <View style={globalStyles.card}>
          <Text style={[
            globalStyles.text,
            {marginBottom: 8},
          ]}>
            {t("Device information")}
          </Text>

          {device ? (
            <>
              <Text style={globalStyles.secondary}>
                {t("Brand:")} {device.brand}
              </Text>
              <Text style={globalStyles.secondary}>
                {t("Model:")} {device.model}
              </Text>
              <Text style={globalStyles.secondary}>
                {t("OS:")} {device.systemName} {device.systemVersion}
              </Text>
              <Text style={globalStyles.secondary}>
                {t("App version:")} {device.appVersion}
              </Text>
              <Text style={globalStyles.secondary}>
                {t("Build:")} {device.buildNumber}
              </Text>
              <Text style={globalStyles.secondary}>
                {t("Simulator:")} {device.isEmulator ? t("Yes") : t("No")}
              </Text>
              <Text style={globalStyles.secondary}>
                {t("Battery:")} {
                  device.batteryLevel >= 0
                    ? `${Math.round(device.batteryLevel * 100)}%`
                    : t("Unavailable")
                }
              </Text>
            </>
          ) : (
            <Text style={globalStyles.secondary}>
              {deviceError
                ? t("Device information unavailable")
                : t("Loading device information...")}
            </Text>
          )}
        </View>

        <View style={globalStyles.card}>
          <Text style={globalStyles.text}>
            {appConfig.name} {appConfig.version}
          </Text>
          <Text style={globalStyles.secondary}>
            {t("Environment:")} {appConfig.environment}
          </Text>
          <Text style={globalStyles.secondary}>
            API: {appConfig.apiUrl}
          </Text>
        </View>


        <Pressable
          style={globalStyles.card}
          onPress={() => navigation.navigate('Contacts')}>
          <Text style={globalStyles.text}>
            {t("Invite friends")}
          </Text>
          <Text style={globalStyles.secondary}>
            {t("Find contacts and share an invitation")}
          </Text>
        </Pressable>

        <View style={globalStyles.card}>
          <Text style={globalStyles.text}>
            {t('language')}
          </Text>

          <View style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 8,
            marginTop: 12,
          }}>
            {languages.map(language => {
              const selected =
                settingsStore.language === language.code;

              return (
                <Pressable
                  key={language.code}
                  disabled={busy}
                  onPress={() =>
                    updateSetting(() =>
                      settingsStore.setLanguage(language.code),
                    )
                  }
                  style={{
                    padding: 10,
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: selected
                      ? colors.primary
                      : colors.border,
                    backgroundColor: selected
                      ? colors.primary
                      : colors.background,
                  }}>
                  <Text style={{
                    color: selected
                      ? colors.buttonText
                      : colors.text,
                    fontWeight: '600',
                  }}>
                    {language.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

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
            {t('signOut')}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
});

export default ProfileScreen;
