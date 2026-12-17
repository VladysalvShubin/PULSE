import EStyleSheet from 'react-native-extended-stylesheet';

export const colors = {
  background: '#101210',
  surface: '#20261E',
  primary: '#C8FF00',
  text: '#FFFFFF',
  secondary: '#909090',
  border: '#343B32',
};

export function initializeStyles() {
  EStyleSheet.build({
    $background: colors.background,
    $surface: colors.surface,
    $primary: colors.primary,
    $text: colors.text,
    $secondary: colors.secondary,
    $spacing: 16,
    $radius: 16,
  });
}

export const globalStyles = EStyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '$background',
    paddingHorizontal: '$spacing',
  },
  card: {
    backgroundColor: '$surface',
    borderRadius: '$radius',
    padding: '$spacing',
    marginBottom: 12,
  },
  heading: {
    color: '$text',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  text: {
    color: '$text',
    fontSize: 16,
  },
  secondary: {
    color: '$secondary',
    fontSize: 14,
  },
});