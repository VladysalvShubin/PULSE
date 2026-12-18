import {useTranslation} from 'react-i18next';
import {observer} from 'mobx-react-lite';
import React from 'react';
import {Text, View, Pressable, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/types';
import {workouts} from '../../data/workouts';
import {colors, globalStyles} from '../../theme/globalStyles';
import {useDispatch, useSelector} from 'react-redux';
import type {AppDispatch, RootState} from '../../redux/store';
import {localDateKey, toggleCompletion} from '../../redux/progressSlice';
import ProgressSyncStatus from '../../components/ProgressSyncStatus';
import WorkoutFavorite from '../../components/WorkoutFavorite';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'WorkoutDetails'
>;

function WorkoutDetailsScreen({route}: Props) {
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const {completed, status} = useSelector((state: RootState) => state.progress);
  const date = route.params.date ?? localDateKey();
  const isComplete = completed.some(
    item => item.workoutId === route.params.workoutId && item.date === date,
  );
  const isFuture = date > localDateKey();
  const workout = workouts.find(
    item => item.id === route.params.workoutId,
  );

  return (
    <SafeAreaView
      edges={['left', 'right', 'bottom']}
      style={globalStyles.screen}>
      <ScrollView contentContainerStyle={{paddingBottom: 16}}>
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

          <WorkoutFavorite workoutId={workout.id} />

          <View style={globalStyles.card}>
            <Text style={globalStyles.secondary}>{t("Workout date")}</Text>
            <Text style={[globalStyles.text, {marginVertical: 8}]}>
              {new Date(date + 'T12:00:00').toLocaleDateString(i18n.language)}
            </Text>
            {isFuture && (
              <Text style={globalStyles.secondary}>
                {t('Choose today or an earlier date to mark a workout complete.')}
              </Text>
            )}
            <Pressable
              accessibilityRole="button"
              disabled={status !== 'ready' || isFuture}
              onPress={() => dispatch(toggleCompletion({workoutId: workout.id, date}))}
              style={{
                backgroundColor: colors.primary,
                padding: 14,
                borderRadius: 12,
                marginVertical: 8,
                opacity: status !== 'ready' || isFuture ? 0.5 : 1,
              }}>
              <Text style={{color: colors.buttonText, fontWeight: 'bold', textAlign: 'center'}}>
                {t(isComplete ? 'Undo completion' : 'Mark workout complete')}
              </Text>
            </Pressable>
            <ProgressSyncStatus />
          </View>
        </>
      )}
      </ScrollView>
    </SafeAreaView>
  );
}
export default observer(WorkoutDetailsScreen);
