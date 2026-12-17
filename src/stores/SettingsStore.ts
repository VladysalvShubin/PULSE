import {makeAutoObservable, runInAction} from 'mobx';
import {storage} from '../services/storage';

type Theme = 'dark' | 'light';

class SettingsStore {
  theme: Theme = 'dark';
  notificationsEnabled = true;

  constructor() {
    makeAutoObservable(this);
  }

  async restoreSettings() {
    const savedTheme = await storage.get('pulse_theme');
    const savedNotifications = await storage.get(
      'pulse_notifications',
    );

    runInAction(() => {
      if (savedTheme === 'dark' || savedTheme === 'light') {
        this.theme = savedTheme;
      }

      if (savedNotifications !== null) {
        this.notificationsEnabled =
          savedNotifications === 'true';
      }
    });
  }

  async toggleTheme() {
    const nextTheme = this.theme === 'dark' ? 'light' : 'dark';

    await storage.set('pulse_theme', nextTheme);

    runInAction(() => {
      this.theme = nextTheme;
    });
  }

  async toggleNotifications() {
    const nextValue = !this.notificationsEnabled;

    await storage.set(
      'pulse_notifications',
      String(nextValue),
    );

    runInAction(() => {
      this.notificationsEnabled = nextValue;
    });
  }
}

export const settingsStore = new SettingsStore();