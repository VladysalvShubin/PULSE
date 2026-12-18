import {useTranslation} from 'react-i18next';
import {observer} from 'mobx-react-lite';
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

function WorkoutDetailsScreen({route}: Props) {
  const {t} = useTranslation();
  const workout = workouts.find(
    item => item.id === route.params.workoutId,
  );

  return (
    <SafeAreaView
      edges={['left', 'right', 'bottom']}
      style={globalStyles.screen}>
      {!workout ? (
        <Text style={globalStyles.text}>{t("Workout not found")}</Text>
      ) : (
        <>
          <Text style={globalStyles.heading}>{t(workout.title)}</Text>

          <View style={globalStyles.card}>
            <Text style={globalStyles.secondary}>{t("Category")}</Text>
            <Text style={globalStyles.text}>{t(workout.category)}</Text>
          </View>

          <View style={globalStyles.card}>
            <Text style={globalStyles.secondary}>{t("Duration")}</Text>
            <Text style={globalStyles.text}>{workout.duration} {t("min")}</Text>
          </View>

          <View style={globalStyles.card}>
            <Text style={globalStyles.secondary}>{t("Difficulty")}</Text>
            <Text style={globalStyles.text}>{t(workout.difficulty)}</Text>
          </View>

          <View style={globalStyles.card}>
            <Text style={globalStyles.text}>{t(workout.description)}</Text>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
export default observer(WorkoutDetailsScreen);
