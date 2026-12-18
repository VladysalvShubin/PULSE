import Clipboard from '@react-native-clipboard/clipboard';

export const clipboardService = {
  copy(text: string) {
    Clipboard.setString(text);
  },

  async paste() {
    return Clipboard.getString();
  },
};
