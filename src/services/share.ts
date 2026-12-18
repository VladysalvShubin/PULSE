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
      `My PULSE workout!\n` +
      `Distance: ${(distance / 1000).toFixed(2)} km\n` +
      `Duration: ${minutes}m ${remainingSeconds}s`;

    return this.shareText(message);
  },
};
