import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {fonts} from '../../theme/typography';
import PulseIcon from '../../assets/icons/pulse.svg';
import LinearGradient from 'react-native-linear-gradient';
import GradientText from '../../components/GradientText';
function HomeScreen() {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#283A15', '#151C11', '#080A08']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      <PulseIcon width={100} height={100} />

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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101210',
    justifyContent: 'center',
    alignItems: 'center',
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
});

export default HomeScreen;