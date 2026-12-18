import {useTranslation} from 'react-i18next';
import {observer} from 'mobx-react-lite';
import React, {useEffect, useState} from 'react';
import {View, Text, Pressable} from 'react-native';
import {showMessage} from 'react-native-flash-message';

import {notificationService} from '../services/notifications';
import {colors, globalStyles} from '../theme/globalStyles';
import {settingsStore} from '../stores/SettingsStore';

function WorkoutNotifications() {
  const {t} = useTranslation();
  const [status, setStatus] = useState('Not checked');
  const [busy, setBusy] = useState(false);
  const [reminderId, setReminderId] = useState<number | null>(null);

  useEffect(() => {
    const subscription = notificationService.listen();

    return () => subscription.remove();
  }, []);

  async function handleAction(
    action: 'permission' | 'test' | 'schedule',
  ) {
    setBusy(true);

    try {
      if (
        action !== 'permission' &&
        !settingsStore.notificationsEnabled
      ) {
        showMessage({
          message: t("Enable notifications in your preferences first"),
          type: 'warning',
        });
        return;
      }

      const granted = await notificationService.requestAccess();

      setStatus(granted ? 'Granted' : 'Not granted');

      if (!granted) {
        showMessage({
          message: t("Notification permission required"),
          type: 'warning',
        });
        return;
      }

      if (action === 'test') {
        notificationService.sendTest();
      }

      if (action === 'schedule') {
        if (reminderId !== null) {
          notificationService.cancelReminder(reminderId);
        }

        const id = notificationService.scheduleReminder();
        setReminderId(id);

        showMessage({
          message: t("Reminder scheduled in 10 seconds"),
          type: 'success',
        });
      }

      if (action === 'permission') {
        showMessage({
          message: t("Notification permission granted"),
          type: 'success',
        });
      }
    } catch (error) {
      console.error('Notification error:', error);

      showMessage({
        message: t("Notification action failed"),
        description:
          error instanceof Error
            ? error.message
            : String(error),
        type: 'danger',
        duration: 10000,
      });
    } finally {
      setBusy(false);
    }
  }

  const actions = [
    {title: 'Enable notifications', action: 'permission'},
    {title: 'Send test notification', action: 'test'},
    {title: 'Remind me in 10 seconds', action: 'schedule'},
  ] as const;

  return (
    <View style={globalStyles.card}>
      <Text style={globalStyles.text}>
        {t("Workout reminders")}
      </Text>

      <Text style={[globalStyles.secondary, {marginVertical: 8}]}>
        {t("Permission:")} {t(status)}
      </Text>

      {actions.map(item => (
        <Pressable
          key={item.action}
          disabled={busy}
          onPress={() => handleAction(item.action)}
          style={{
            borderWidth: 1,
            borderColor: colors.primary,
            borderRadius: 12,
            padding: 14,
            marginTop: 10,
            opacity: busy ? 0.5 : 1,
          }}>
          <Text
            style={{
              color: colors.primary,
              textAlign: 'center',
              fontWeight: '600',
            }}>
            {t(item.title)}
          </Text>
        </Pressable>
      ))}

      {reminderId !== null && (
        <Pressable
          onPress={() => {
            notificationService.cancelReminder(reminderId);
            setReminderId(null);
          }}
          style={{padding: 14}}>
          <Text style={{
            color: colors.secondary,
            textAlign: 'center',
          }}>
            {t("Cancel reminder")}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

export default observer(WorkoutNotifications);
