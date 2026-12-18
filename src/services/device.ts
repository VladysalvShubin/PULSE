import DeviceInfo from 'react-native-device-info';

export const deviceService = {
  async getInfo() {
    return {
      brand: DeviceInfo.getBrand(),
      model: DeviceInfo.getModel(),
      systemName: DeviceInfo.getSystemName(),
      systemVersion: DeviceInfo.getSystemVersion(),
      appVersion: DeviceInfo.getVersion(),
      buildNumber: DeviceInfo.getBuildNumber(),
      isEmulator: await DeviceInfo.isEmulator(),
      batteryLevel: await DeviceInfo.getBatteryLevel(),
    };
  },
};