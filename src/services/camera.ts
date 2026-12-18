import i18n from '../localization/i18n';
import {
  launchCamera,
  launchImageLibrary,
  Asset,
  ImagePickerResponse,
} from 'react-native-image-picker';

import {permissionService} from './permissions';

function getAsset(response: ImagePickerResponse): Asset | null {
  if (response.didCancel) {
    return null;
  }

  if (response.errorCode) {
    throw new Error(response.errorMessage || response.errorCode);
  }

  return response.assets?.[0] ?? null;
}

export const cameraService = {
  async takePhoto() {
    const granted = await permissionService.requestCamera();

    if (!granted) {
      throw new Error(i18n.t("Camera permission is required"));
    }

    return getAsset(
      await launchCamera({
        mediaType: 'photo',
        quality: 0.8,
        saveToPhotos: false,
      }),
    );
  },

  async recordVideo() {
    const cameraGranted = await permissionService.requestCamera();

    if (!cameraGranted) {
      throw new Error(i18n.t("Camera permission is required"));
    }

    const microphoneGranted =
      await permissionService.requestMicrophone();

    if (!microphoneGranted) {
      throw new Error(i18n.t("Microphone permission is required"));
    }

    return getAsset(
      await launchCamera({
        mediaType: 'video',
        videoQuality: 'medium',
        durationLimit: 60,
        saveToPhotos: false,
      }),
    );
  },

  async chooseFromGallery() {
    return getAsset(
      await launchImageLibrary({
        mediaType: 'mixed',
        selectionLimit: 1,
      }),
    );
  },
};
