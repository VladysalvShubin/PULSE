import {useTranslation} from 'react-i18next';
import {observer} from 'mobx-react-lite';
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

function WorkoutBottomSheet({
  modalRef,
  workout,
  onDetails,
}: Props) {
  const {t} = useTranslation();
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
              {t(workout.title)}
            </Text>

            <Text style={globalStyles.secondary}>
              {workout.duration} {t("min")} · {t(workout.difficulty)}
            </Text>

            <Text style={[globalStyles.text, {marginTop: 16}]}>
              {t(workout.description)}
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
                {t("View workout")}
              </Text>
            </Pressable>
          </>
        )}
      </BottomSheetView>
    </BottomSheetModal>
  );
}
export default observer(WorkoutBottomSheet);
