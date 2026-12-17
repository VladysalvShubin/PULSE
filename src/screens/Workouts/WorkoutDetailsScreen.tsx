import React from 'react';
import {Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/types';
import {workouts} from '../../data/workouts';
import {globalStyles} from '../../theme/globalStyles';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'WorkoutDetails'
>;

export default function WorkoutDetailsScreen({route}: Props) {
  const workout = workouts.find(
    item => item.id === route.params.workoutId,
  );

  return (
    <SafeAreaView
      edges={['left', 'right', 'bottom']}
      style={globalStyles.screen}>
      {!workout ? (
        <Text style={globalStyles.text}>Workout not found</Text>
      ) : (
        <>
          <Text style={globalStyles.heading}>{workout.title}</Text>

          <View style={globalStyles.card}>
            <Text style={globalStyles.secondary}>Category</Text>
            <Text style={globalStyles.text}>{workout.category}</Text>
          </View>

          <View style={globalStyles.card}>
            <Text style={globalStyles.secondary}>Duration</Text>
            <Text style={globalStyles.text}>{workout.duration} min</Text>
          </View>

          <View style={globalStyles.card}>
            <Text style={globalStyles.secondary}>Difficulty</Text>
            <Text style={globalStyles.text}>{workout.difficulty}</Text>
          </View>

          <View style={globalStyles.card}>
            <Text style={globalStyles.text}>{workout.description}</Text>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}