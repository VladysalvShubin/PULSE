import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {RootStackParamList} from './types';
import {colors} from '../theme/globalStyles';
import BottomTabs from './BottomTabs';
import WorkoutDetailsScreen from '../screens/Workouts/WorkoutDetailsScreen';

const Stack =
  createNativeStackNavigator<RootStackParamList>();

export default function PrivateStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        statusBarStyle: 'light',
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.text,
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}>
      <Stack.Screen
        name="Main"
        component={BottomTabs}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="WorkoutDetails"
        component={WorkoutDetailsScreen}
        options={{title: 'Workout Details'}}
      />
    </Stack.Navigator>
  );
}