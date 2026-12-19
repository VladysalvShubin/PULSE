import {PermissionsAndroid, Platform} from 'react-native';
import Contacts from 'react-native-contacts';

export const contactsService = {
  async requestAccess() {
    if (Platform.OS === 'android') {
      const permission = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
      );

      return permission === PermissionsAndroid.RESULTS.GRANTED;
    }

    const permission = await Contacts.requestPermission();

    return permission === 'authorized';
  },

  async getContacts() {
    return Contacts.getAllWithoutPhotos();
  },
};