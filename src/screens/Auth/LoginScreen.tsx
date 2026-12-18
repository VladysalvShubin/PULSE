import {useTranslation} from 'react-i18next';
import {observer} from 'mobx-react-lite';
import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {showMessage} from 'react-native-flash-message';
import {authStore} from '../../stores/AuthStore';
import {colors} from '../../theme/globalStyles';
import {fonts} from '../../theme/typography';
import PulseIcon from '../../assets/icons/pulse.svg';

function LoginScreen() {
  const {t} = useTranslation();
  const styles = createStyles();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setLoading(true);

    try {
      await authStore.login(email.trim(), password);

      showMessage({
        message: t("Welcome to PULSE!"),
        type: 'success',
      });
    } catch (error) {
      showMessage({
        message: t("Login failed"),
        description:
          error instanceof Error ? error.message : t("Try again"),
        type: 'danger',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <PulseIcon width={80} height={80} />

        <Text style={styles.title}>PULSE</Text>
        <Text style={styles.subtitle}>{t('welcome')}</Text>

        <TextInput
          style={styles.input}
          placeholder={t('email')}
          placeholderTextColor={colors.secondary}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <TextInput
          style={styles.input}
          placeholder={t('password')}
          placeholderTextColor={colors.secondary}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Pressable
          style={styles.button}
          onPress={handleLogin}
          disabled={loading}>
          <Text style={styles.buttonText}>
            {loading ? t('signingIn') : t('signIn')}
          </Text>
        </Pressable>

        <Text style={styles.hint}>
          {t("Demo access · Use any valid email and 6+ characters")}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const createStyles = () => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 24,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontFamily: fonts.headingBold,
    fontSize: 64,
    color: colors.primary,
    letterSpacing: 4,
  },
  subtitle: {
    color: colors.secondary,
    fontSize: 16,
    marginBottom: 32,
  },
  input: {
    width: '100%',
    backgroundColor: colors.surface,
    color: colors.text,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 12,
  },
  button: {
    width: '100%',
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  buttonText: {
    color: colors.buttonText,
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
  hint: {
    color: colors.secondary,
    fontSize: 12,
    marginTop: 20,
    textAlign: 'center',
  },
});
export default observer(LoginScreen);
