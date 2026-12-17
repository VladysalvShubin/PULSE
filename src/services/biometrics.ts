import ReactNativeBiometrics from 'react-native-biometrics';

const biometrics = new ReactNativeBiometrics();

export const biometricService = {
  async checkAvailability() {
    return biometrics.isSensorAvailable();
  },

  async authenticate() {
    const result = await biometrics.simplePrompt({
      promptMessage: 'Unlock PULSE',
      cancelButtonText: 'Cancel',
    });

    return result.success;
  },
};