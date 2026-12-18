import {makeAutoObservable, runInAction} from 'mobx';
import {storage} from '../services/storage';
import i18n, {
  Language,
  localizationReady,
} from '../localization/i18n';

type Theme = 'dark' | 'light';

class SettingsStore {
  theme: Theme = 'dark';
  language: Language = 'en';
  notificationsEnabled = true;

  constructor() {
    makeAutoObservable(this);
  }

  async restoreSettings() {
    const savedTheme = await storage.get('pulse_theme');
    const savedNotifications = await storage.get(
      'pulse_notifications',
    );
    const savedLanguage = await storage.get(
      'pulse_language',
    );

    const language: Language =
      savedLanguage === 'uk' || savedLanguage === 'pl'
        ? savedLanguage
        : 'en';

    await localizationReady;
    await i18n.changeLanguage(language);

    runInAction(() => {
      if (savedTheme === 'dark' || savedTheme === 'light') {
        this.theme = savedTheme;
      }

      if (savedNotifications !== null) {
        this.notificationsEnabled =
          savedNotifications === 'true';
      }

      this.language = language;
    });
  }

  async setLanguage(language: Language) {
    await localizationReady;
    await storage.set('pulse_language', language);
    await i18n.changeLanguage(language);

    runInAction(() => {
      this.language = language;
    });
  }

  async toggleTheme() {
    const nextTheme = this.theme === 'dark'
      ? 'light'
      : 'dark';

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