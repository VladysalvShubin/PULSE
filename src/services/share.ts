import i18n from '../localization/i18n';
import Share from 'react-native-share';

export const shareService = {
  async shareText(message: string) {
    return Share.open({
      title: 'PULSE',
      message,
      failOnCancel: false,
    });
  },

  async shareWorkout(distance: number, seconds: number) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    const message =
      i18n.t("My PULSE workout!") + "\n" +
      i18n.t("Distance:") + " " + (distance / 1000).toFixed(2) + " " + i18n.t("km") + "\n" +
      i18n.t("Duration:") + " " + minutes + " " + i18n.t("min") + " " + remainingSeconds + " " + i18n.t("sec");

    return this.shareText(message);
  },
};
