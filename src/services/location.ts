import Geolocation from '@react-native-community/geolocation';
import {permissionService} from './permissions';

export type Coordinates = {
  latitude: number;
  longitude: number;
  accuracy: number;
};

Geolocation.setRNConfiguration({
  skipPermissionRequests: true,
  authorizationLevel: 'whenInUse',
  enableBackgroundLocationUpdates: false,
});

export const locationService = {
  async requestAccess() {
    return permissionService.requestLocation();
  },

  getCurrentPosition() {
    return new Promise<Coordinates>((resolve, reject) => {
      Geolocation.getCurrentPosition(
        position => resolve(position.coords),
        reject,
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 5000,
        },
      );
    });
  },

  watchPosition(
    onPosition: (position: Coordinates) => void,
    onError: (message: string) => void,
  ) {
    return Geolocation.watchPosition(
      position => onPosition(position.coords),
      error => onError(error.message),
      {
        enableHighAccuracy: true,
        distanceFilter: 5,
        maximumAge: 0,
        timeout: 15000,
      },
    );
  },

  stopWatching(id: number) {
    Geolocation.clearWatch(id);
  },

  calculateDistance(
    first: Coordinates,
    second: Coordinates,
  ) {
    const radius = 6371000;
    const radians = (value: number) =>
      value * Math.PI / 180;

    const latitudeDifference = radians(
      second.latitude - first.latitude,
    );

    const longitudeDifference = radians(
      second.longitude - first.longitude,
    );

    const a =
      Math.sin(latitudeDifference / 2) ** 2 +
      Math.cos(radians(first.latitude)) *
      Math.cos(radians(second.latitude)) *
      Math.sin(longitudeDifference / 2) ** 2;

    return radius * 2 * Math.asin(
      Math.sqrt(Math.min(1, a)),
    );
  },
};