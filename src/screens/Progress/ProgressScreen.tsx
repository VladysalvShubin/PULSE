import React, {useEffect} from 'react';
import {Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import {colors, globalStyles} from '../../theme/globalStyles';

export default function ProgressScreen() {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(60, {duration: 1200});
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progress.value}%` as `${number}%`,
  }));

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={globalStyles.screen}>
      <Text style={globalStyles.heading}>Progress</Text>

      <View style={globalStyles.card}>
        <Text style={globalStyles.secondary}>Weekly goal</Text>

        <Text
          style={{
            color: colors.primary,
            fontSize: 36,
            fontWeight: 'bold',
            marginVertical: 12,
          }}>
          3 / 5
        </Text>

        <View
          style={{
            height: 10,
            borderRadius: 5,
            backgroundColor: colors.border,
            overflow: 'hidden',
          }}>
          <Animated.View
            style={[
              {
                height: 10,
                borderRadius: 5,
                backgroundColor: colors.primary,
              },
              animatedStyle,
            ]}
          />
        </View>

        <Text style={[globalStyles.secondary, {marginTop: 12}]}>
          Workouts completed
        </Text>
      </View>
    </SafeAreaView>
  );
}