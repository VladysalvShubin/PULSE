import Contacts from 'react-native-contacts';

export const contactsService = {
  async requestAccess() {
    const permission = await Contacts.requestPermission();

    return permission === 'authorized';
  },

  async getContacts() {
    return Contacts.getAllWithoutPhotos();
  },
};
