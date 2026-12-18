import {useTranslation} from 'react-i18next';
import {observer} from 'mobx-react-lite';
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
  favorite?: boolean;
  onPress: () => void;
};

function WorkoutCard({workout, onPress, favorite = false}: Props) {
  const {t} = useTranslation();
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
          {favorite ? '★ ' : ''}{t(workout.title)}
        </Text>

        <Text style={globalStyles.secondary}>
          {t(workout.category)} · {workout.duration} {t("min")}
        </Text>

        <Text style={globalStyles.secondary}>
          {t(workout.difficulty)}
        </Text>
      </Pressable>
    </Animated.View>
  );
}
export default observer(WorkoutCard);
