import i18n from '../localization/i18n';
import ReactNativeBiometrics from 'react-native-biometrics';

const biometrics = new ReactNativeBiometrics();

export const biometricService = {
  async checkAvailability() {
    return biometrics.isSensorAvailable();
  },

  async authenticate() {
    const result = await biometrics.simplePrompt({
      promptMessage: i18n.t("Unlock PULSE"),
      cancelButtonText: i18n.t("Cancel"),
    });

    return result.success;
  },
};
