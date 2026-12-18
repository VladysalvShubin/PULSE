import {observer} from 'mobx-react-lite';
import React, {useEffect} from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import SplashScreen from 'react-native-splash-screen';

import {authStore} from '../../stores/AuthStore';
import {settingsStore} from '../../stores/SettingsStore';
import {colors} from '../../theme/globalStyles';
import {fonts} from '../../theme/typography';
import PulseIcon from '../../assets/icons/pulse.svg';

function InitScreen() {
  const styles = createStyles();
  useEffect(() => {
    async function initialize() {
      try {
        try {
          await settingsStore.restoreSettings();
        } catch (error) {
          console.warn('Settings restore failed:', error);
        }

        await authStore.restoreSession();
      } finally {
        SplashScreen.hide();
      }
    }

    initialize();
  }, []);

  return (
    <View style={styles.container}>
      <PulseIcon width={90} height={90} />

      <Text style={styles.title}>PULSE</Text>

      <ActivityIndicator
        size="small"
        color={colors.primary}
        style={styles.loader}
      />
    </View>
  );
}

const createStyles = () => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: colors.primary,
    fontFamily: fonts.headingBold,
    fontSize: 64,
    letterSpacing: 4,
  },
  loader: {
    marginTop: 24,
  },
});
export default observer(InitScreen);
