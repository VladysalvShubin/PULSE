import i18n from '../localization/i18n';
import {makeAutoObservable, runInAction} from 'mobx';
import {secureStorage} from '../services/storage';

type Session = {
  email: string;
  name: string;
};

class AuthStore {
  session: Session | null = null;
  isLoading = true;

  constructor() {
    makeAutoObservable(this);
  }

  get isAuthenticated() {
    return this.session !== null;
  }

  async restoreSession() {
    try {
      const savedSession = await secureStorage.get('pulse_session');

      if (savedSession) {
        const session = JSON.parse(savedSession) as Session;

        runInAction(() => {
          this.session = session;
        });
      }
    } catch (error) {
      console.error('Session restore failed:', error);
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  async login(email: string, password: string) {
    if (!email.includes('@') || password.length < 6) {
      throw new Error(i18n.t('Invalid email or password'));
    }

    const session: Session = {
      email,
      name: email.split('@')[0],
    };

    await secureStorage.set(
      'pulse_session',
      JSON.stringify(session),
    );

    runInAction(() => {
      this.session = session;
    });
  }

  async logout() {
    await secureStorage.remove('pulse_session');

    runInAction(() => {
      this.session = null;
    });
  }
}

export const authStore = new AuthStore();