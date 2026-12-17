import AsyncStorage from '@react-native-async-storage/async-storage';
import EncryptedStorage from 'react-native-encrypted-storage';

export const storage = {
  async set(key: string, value: string) {
    await AsyncStorage.setItem(key, value);
  },

  async get(key: string) {
    return AsyncStorage.getItem(key);
  },

  async remove(key: string) {
    await AsyncStorage.removeItem(key);
  },
};

export const secureStorage = {
  async set(key: string, value: string) {
    await EncryptedStorage.setItem(key, value);
  },

  async get(key: string) {
    return EncryptedStorage.getItem(key);
  },

  async remove(key: string) {
    await EncryptedStorage.removeItem(key);
  },
};