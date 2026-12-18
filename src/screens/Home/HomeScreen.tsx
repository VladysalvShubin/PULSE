import {useTranslation} from 'react-i18next';
import {settingsStore} from '../../stores/SettingsStore';
import {observer} from 'mobx-react-lite';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {
  CopilotStep,
  walkthroughable,
  useCopilot,
} from 'react-native-copilot';

import {fonts} from '../../theme/typography';
import {colors, globalStyles} from '../../theme/globalStyles';
import {RootStackParamList} from '../../navigation/types';
import {articles} from '../../data/articles';

import PulseIcon from '../../assets/icons/pulse.svg';
import LinearGradient from 'react-native-linear-gradient';
import GradientText from '../../components/GradientText';

const WalkthroughView = walkthroughable(View);

function HomeScreen() {
  const {t} = useTranslation();
  const styles = createStyles();
  const isDark = settingsStore.theme === 'dark';

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const {start} = useCopilot();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={isDark
          ? ['#283A15', '#151C11', '#080A08']
          : ['#E4EFCB', '#F5F7F2', '#FFFFFF']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView
        edges={['top', 'left', 'right']}
        style={{flex: 1}}>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            flexGrow: 1,
            padding: 16,
            paddingBottom: 24,
          }}>

          <CopilotStep
            text={t("Welcome to PULSE, your personal fitness and activity tracker.")}
            order={1}
            name="welcome">
            <WalkthroughView style={styles.hero}>
              <PulseIcon width={90} height={90} />

              <GradientText
                colors={isDark
                  ? ['#E5FF80', '#C8FF00', '#65A30D']
                  : ['#84A800', '#527800', '#365300']}
                style={styles.title}>
                PULSE
              </GradientText>

              <Text style={styles.subtitle}>
                {t("Fitness & Activity Tracker")}
              </Text>

              <Text style={styles.description}>
                {t("Build your strength. Track your progress.")}
              </Text>
            </WalkthroughView>
          </CopilotStep>

          <CopilotStep
            text={t("Explore workouts, track your outdoor activity and monitor your progress.")}
            order={2}
            name="overview">
            <WalkthroughView style={globalStyles.card}>
              <Text style={globalStyles.text}>
                {t("Your fitness journey")}
              </Text>

              <Text style={[
                globalStyles.secondary,
                {marginTop: 8},
              ]}>
                {t("Train consistently, stay active and build healthy habits.")}
              </Text>
            </WalkthroughView>
          </CopilotStep>

          <CopilotStep
            text={t("Read fitness guides and discover useful training and recovery tips.")}
            order={3}
            name="articles">
            <WalkthroughView>
              <Text style={[
                globalStyles.heading,
                {fontSize: 24, marginTop: 12},
              ]}>
                {t("Fitness guides")}
              </Text>

              {articles.map(article => (
                <Pressable
                  key={article.id}
                  style={globalStyles.card}
                  onPress={() =>
                    navigation.navigate('ArticleDetails', {
                      articleId: article.id,
                    })
                  }>
                  <Text style={{
                    color: colors.primary,
                    fontSize: 12,
                    marginBottom: 8,
                  }}>
                    {t(article.category)}
                  </Text>

                  <Text style={globalStyles.text}>
                    {t(article.title)}
                  </Text>

                  <Text style={[
                    globalStyles.secondary,
                    {marginTop: 8},
                  ]}>
                    {t("Read article →")}
                  </Text>
                </Pressable>
              ))}
            </WalkthroughView>
          </CopilotStep>

          <Pressable
            onPress={() => {
              void start();
            }}
            style={styles.tutorialButton}>
            <Text style={styles.tutorialText}>
              {t("Take a quick tour")}
            </Text>
          </Pressable>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const createStyles = () => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  hero: {
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 16,
  },

  title: {
    fontFamily: fonts.headingBold,
    fontSize: 64,
    color: colors.primary,
    letterSpacing: 4,
  },

  subtitle: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.text,
    marginTop: 8,
  },

  description: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.secondary,
    marginTop: 8,
  },

  tutorialButton: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 12,
    padding: 14,
    marginTop: 12,
  },

  tutorialText: {
    color: colors.primary,
    fontFamily: fonts.semiBold,
    textAlign: 'center',
  },
});

export default observer(HomeScreen);
