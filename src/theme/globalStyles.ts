import EStyleSheet from 'react-native-extended-stylesheet';
import {settingsStore} from '../stores/SettingsStore';

export const darkColors = {
  background: '#101210',
  surface: '#20261E',
  primary: '#C8FF00',
  text: '#FFFFFF',
  secondary: '#B5BDB2',
  border: '#343B32',
};

export const lightColors = {
  background: '#F3F5F0',
  surface: '#FFFFFF',
  primary: '#426300',
  text: '#111811',
  secondary: '#454F43',
  border: '#CDD5C8',
};

export const colors = {
  get buttonText() {
    return settingsStore.theme === 'dark'
      ? '#101210'
      : '#FFFFFF';
  },
  get background() {
    return palette().background;
  },
  get surface() {
    return palette().surface;
  },
  get primary() {
    return palette().primary;
  },
  get text() {
    return palette().text;
  },
  get secondary() {
    return palette().secondary;
  },
  get border() {
    return palette().border;
  },
};

function palette() {
  return settingsStore.theme === 'dark'
    ? darkColors
    : lightColors;
}

export function initializeStyles() {
  EStyleSheet.build({
    $spacing: 16,
    $radius: 16,
  });
}

const layout = EStyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: '$spacing',
  },
  card: {
    borderRadius: '$radius',
    padding: '$spacing',
    marginBottom: 12,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  text: {
    fontSize: 16,
  },
  secondary: {
    fontSize: 14,
  },
});

export const globalStyles = {
  get screen() {
    return {
      ...layout.screen,
      backgroundColor: colors.background,
    };
  },
  get card() {
    return {
      ...layout.card,
      backgroundColor: colors.surface,
    };
  },
  get heading() {
    return {
      ...layout.heading,
      color: colors.text,
    };
  },
  get text() {
    return {
      ...layout.text,
      color: colors.text,
    };
  },
  get secondary() {
    return {
      ...layout.secondary,
      color: colors.secondary,
    };
  },
};