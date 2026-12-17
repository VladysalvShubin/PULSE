import React from 'react';
import {Pressable, Text} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import {Workout} from '../data/workouts';
import {globalStyles} from '../theme/globalStyles';

type Props = {
  workout: Workout;
  onPress: () => void;
};

export default function WorkoutCard({workout, onPress}: Props) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        style={globalStyles.card}
        onPress={onPress}
        onPressIn={() => {
          scale.value = withSpring(0.96);
        }}
        onPressOut={() => {
          scale.value = withSpring(1);
        }}>
        <Text style={globalStyles.text}>
          {workout.title}
        </Text>

        <Text style={globalStyles.secondary}>
          {workout.category} · {workout.duration} min
        </Text>

        <Text style={globalStyles.secondary}>
          {workout.difficulty}
        </Text>
      </Pressable>
    </Animated.View>
  );
}