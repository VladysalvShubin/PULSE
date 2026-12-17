import React from 'react';
import {Text, Pressable} from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import {Workout} from '../data/workouts';
import {colors, globalStyles} from '../theme/globalStyles';

type Props = {
  modalRef: React.RefObject<BottomSheetModal | null>;
  workout: Workout | null;
  onDetails: () => void;
};

export default function WorkoutBottomSheet({
  modalRef,
  workout,
  onDetails,
}: Props) {
  return (
    <BottomSheetModal
      ref={modalRef}
      snapPoints={['40%']}
      enableDynamicSizing={false}
      backgroundStyle={{backgroundColor: colors.surface}}
      handleIndicatorStyle={{backgroundColor: colors.secondary}}>
      <BottomSheetView style={{padding: 20}}>
        {workout && (
          <>
            <Text style={globalStyles.heading}>
              {workout.title}
            </Text>

            <Text style={globalStyles.secondary}>
              {workout.duration} min · {workout.difficulty}
            </Text>

            <Text style={[globalStyles.text, {marginTop: 16}]}>
              {workout.description}
            </Text>

            <Pressable
              onPress={onDetails}
              style={{
                backgroundColor: colors.primary,
                padding: 16,
                borderRadius: 12,
                marginTop: 20,
              }}>
              <Text style={{textAlign: 'center', fontWeight: 'bold'}}>
                View workout
              </Text>
            </Pressable>
          </>
        )}
      </BottomSheetView>
    </BottomSheetModal>
  );
}