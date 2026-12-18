import {Notifications} from 'react-native-notifications';
import {requestNotifications, RESULTS} from 'react-native-permissions';

type LocalNotification = Parameters<
  typeof Notifications.postLocalNotification
>[0] & {
  fireDate?: string;
};

function createNotification(
  title: string,
  body: string,
  fireDate?: string,
): LocalNotification {
  return {
    identifier: String(Date.now()),
    title,
    body,
    sound: 'default',
    badge: 1,
    type: 'local',
    thread: 'workouts',
    payload: {},
    ...(fireDate ? {fireDate} : {}),
  };
}

export const notificationService = {
  async requestAccess() {
    const {status} = await requestNotifications([
      'alert',
      'sound',
      'badge',
    ]);

    return status === RESULTS.GRANTED;
  },

  sendTest() {
    return Notifications.postLocalNotification(
      createNotification(
        'PULSE',
        'Time to reach your fitness goals!',
        new Date(Date.now() + 1000).toISOString(),
      ),
    );
  },

  scheduleReminder() {
    return Notifications.postLocalNotification(
      createNotification(
        'Workout reminder',
        'Your next workout is waiting for you!',
        new Date(Date.now() + 10000).toISOString(),
      ),
    );
  },

  cancelReminder(id: number) {
    Notifications.cancelLocalNotification(id);
  },

  listen() {
    return Notifications.events()
      .registerNotificationReceivedForeground(
        (_notification, completion) => {
          console.log('PULSE: foreground notification received', _notification);
          completion({
            alert: true,
            sound: true,
            badge: true,
          });
        },
      );
  },
};