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
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const {start} = useCopilot();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#283A15', '#151C11', '#080A08']}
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
            text="Welcome to PULSE, your personal fitness and activity tracker."
            order={1}
            name="welcome">
            <WalkthroughView style={styles.hero}>
              <PulseIcon width={90} height={90} />

              <GradientText
                colors={['#E5FF80', '#C8FF00', '#65A30D']}
                style={styles.title}>
                PULSE
              </GradientText>

              <Text style={styles.subtitle}>
                Fitness & Activity Tracker
              </Text>

              <Text style={styles.description}>
                Build your strength. Track your progress.
              </Text>
            </WalkthroughView>
          </CopilotStep>

          <CopilotStep
            text="Explore workouts, track your outdoor activity and monitor your progress."
            order={2}
            name="overview">
            <WalkthroughView style={globalStyles.card}>
              <Text style={globalStyles.text}>
                Your fitness journey
              </Text>

              <Text style={[
                globalStyles.secondary,
                {marginTop: 8},
              ]}>
                Train consistently, stay active and build
                healthy habits.
              </Text>
            </WalkthroughView>
          </CopilotStep>

          <CopilotStep
            text="Read fitness guides and discover useful training and recovery tips."
            order={3}
            name="articles">
            <WalkthroughView>
              <Text style={[
                globalStyles.heading,
                {fontSize: 24, marginTop: 12},
              ]}>
                Fitness guides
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
                    {article.category}
                  </Text>

                  <Text style={globalStyles.text}>
                    {article.title}
                  </Text>

                  <Text style={[
                    globalStyles.secondary,
                    {marginTop: 8},
                  ]}>
                    Read article →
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
              Take a quick tour
            </Text>
          </Pressable>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101210',
  },

  hero: {
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 16,
  },

  title: {
    fontFamily: fonts.headingBold,
    fontSize: 64,
    color: '#C8FF00',
    letterSpacing: 4,
  },

  subtitle: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: '#FFFFFF',
    marginTop: 8,
  },

  description: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: '#909090',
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

export default HomeScreen;
