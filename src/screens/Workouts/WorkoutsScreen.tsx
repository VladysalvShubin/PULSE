import React, {useRef, useState} from 'react';
import {FlatList, Text, Pressable} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import DatePicker from 'react-native-date-picker';
import {showMessage} from 'react-native-flash-message';

import {workouts, Workout} from '../../data/workouts';
import WorkoutCard from '../../components/WorkoutCard';
import WorkoutBottomSheet from '../../components/WorkoutBottomSheet';
import {colors, globalStyles} from '../../theme/globalStyles';
import {RootStackParamList} from '../../navigation/types';

export default function WorkoutsScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const modalRef = useRef<BottomSheetModal>(null);

  const [selectedWorkout, setSelectedWorkout] =
    useState<Workout | null>(null);

  const [date, setDate] = useState(new Date());
  const [datePickerOpen, setDatePickerOpen] = useState(false);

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

      <Pressable
        style={globalStyles.card}
        onPress={() => setDatePickerOpen(true)}>

        <Text style={globalStyles.secondary}>
          Workout date
        </Text>

        <Text style={{
          color: colors.primary,
          fontSize: 22,
          fontWeight: 'bold',
          marginVertical: 6,
        }}>
          {date.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </Text>

        <Text style={globalStyles.secondary}>
          Tap to select a date
        </Text>
      </Pressable>

      <DatePicker
        modal
        open={datePickerOpen}
        date={date}
        mode="date"
        theme="dark"
        title="Select workout date"
        confirmText="Confirm"
        cancelText="Cancel"
        onConfirm={selectedDate => {
          setDatePickerOpen(false);
          setDate(selectedDate);

          showMessage({
            message: 'Workout date selected',
            type: 'success',
          });
        }}
        onCancel={() => {
          setDatePickerOpen(false);
        }}
      />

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