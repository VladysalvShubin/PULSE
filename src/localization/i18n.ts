import {extraTranslations} from './extraTranslations';
import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';

export type Language = 'en' | 'uk' | 'pl';

export const languages: {
  code: Language;
  label: string;
}[] = [
  {code: 'en', label: 'English'},
  {code: 'uk', label: 'Українська'},
  {code: 'pl', label: 'Polski'},
];

export const localizationReady = i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          ...extraTranslations.en,
          home: 'Home',
          workouts: 'Workouts',
          activity: 'Activity',
          progress: 'Progress',
          profile: 'Profile',
          language: 'Language',
          theme: 'Theme preference',
          notifications: 'Notifications',
          dark: 'Dark',
          light: 'Light',
          signOut: 'Sign out',
          signIn: 'Sign in',
          signingIn: 'Signing in...',
          email: 'Email address',
          password: 'Password',
          welcome: 'Welcome back, athlete.',
          preferenceSaved: 'Preference saved',
        },
      },
      uk: {
        translation: {
          ...extraTranslations.uk,
          home: 'Головна',
          workouts: 'Тренування',
          activity: 'Активність',
          progress: 'Прогрес',
          profile: 'Профіль',
          language: 'Мова',
          theme: 'Тема оформлення',
          notifications: 'Сповіщення',
          dark: 'Темна',
          light: 'Світла',
          signOut: 'Вийти',
          signIn: 'Увійти',
          signingIn: 'Вхід...',
          email: 'Електронна пошта',
          password: 'Пароль',
          welcome: 'З поверненням, атлете!',
          preferenceSaved: 'Налаштування збережено',
        },
      },
      pl: {
        translation: {
          ...extraTranslations.pl,
          home: 'Główna',
          workouts: 'Treningi',
          activity: 'Aktywność',
          progress: 'Postępy',
          profile: 'Profil',
          language: 'Język',
          theme: 'Motyw aplikacji',
          notifications: 'Powiadomienia',
          dark: 'Ciemny',
          light: 'Jasny',
          signOut: 'Wyloguj się',
          signIn: 'Zaloguj się',
          signingIn: 'Logowanie...',
          email: 'Adres e-mail',
          password: 'Hasło',
          welcome: 'Witaj ponownie, sportowcu!',
          preferenceSaved: 'Zapisano ustawienia',
        },
      },
    },
    lng: 'en',
    fallbackLng: 'en',
    keySeparator: false,
    nsSeparator: false,
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });

export default i18n;
