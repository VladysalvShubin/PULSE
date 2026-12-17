import React, {useRef, useState} from 'react';
import {FlatList, Text} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

import {workouts, Workout} from '../../data/workouts';
import WorkoutCard from '../../components/WorkoutCard';
import WorkoutBottomSheet from '../../components/WorkoutBottomSheet';
import {globalStyles} from '../../theme/globalStyles';
import {RootStackParamList} from '../../navigation/types';

export default function WorkoutsScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const modalRef = useRef<BottomSheetModal>(null);
  const [selectedWorkout, setSelectedWorkout] =
    useState<Workout | null>(null);

  function openWorkout(workout: Workout) {
    setSelectedWorkout(workout);
    modalRef.current?.present();
  }

  function openDetails() {
    if (!selectedWorkout) {
      return;
    }

    modalRef.current?.dismiss();

    navigation.navigate('WorkoutDetails', {
      workoutId: selectedWorkout.id,
    });
  }

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={globalStyles.screen}>
      <Text style={globalStyles.heading}>Workouts</Text>

      <FlatList
        data={workouts}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <WorkoutCard
            workout={item}
            onPress={() => openWorkout(item)}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 16}}
      />

      <WorkoutBottomSheet
        modalRef={modalRef}
        workout={selectedWorkout}
        onDetails={openDetails}
      />
    </SafeAreaView>
  );
}