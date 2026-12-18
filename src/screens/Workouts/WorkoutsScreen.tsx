import {useTranslation} from 'react-i18next';
import {useQuery} from '@apollo/client/react';
import {GET_FAVORITES, FavoritesData} from '../../apollo/favorites';
import {localDateKey} from '../../redux/progressSlice';
import {settingsStore} from '../../stores/SettingsStore';
import {observer} from 'mobx-react-lite';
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

function WorkoutsScreen() {
  const {t, i18n} = useTranslation();
  const [showFavorites, setShowFavorites] = useState(false);
  const {data: favoriteData, loading: favoritesLoading, error: favoritesError, refetch} =
    useQuery<FavoritesData>(GET_FAVORITES, {fetchPolicy: 'cache-first'});
  const favoriteIds = new Set(
    (favoriteData?.workoutFavorites ?? [])
      .filter(item => item.isFavorite)
      .map(item => item.id),
  );
  const visibleWorkouts = showFavorites
    ? workouts.filter(workout => favoriteIds.has(workout.id))
    : workouts;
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
      date: localDateKey(date),
    });
  }

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={globalStyles.screen}>

      <Text style={globalStyles.heading}>{t("workouts")}</Text>

      <Pressable
        style={globalStyles.card}
        onPress={() => setDatePickerOpen(true)}>

        <Text style={globalStyles.secondary}>
          {t("Workout date")}
        </Text>

        <Text style={{
          color: colors.primary,
          fontSize: 22,
          fontWeight: 'bold',
          marginVertical: 6,
        }}>
          {date.toLocaleDateString(i18n.language, {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </Text>

        <Text style={globalStyles.secondary}>
          {t("Tap to select a date")}
        </Text>
      </Pressable>

      <DatePicker
        modal
        open={datePickerOpen}
        date={date}
        mode="date"
        locale={i18n.language}
        theme={settingsStore.theme}
        title={t("Select workout date")}
        confirmText={t("Confirm")}
        cancelText={t("Cancel")}
        onConfirm={selectedDate => {
          setDatePickerOpen(false);
          setDate(selectedDate);

          showMessage({
            message: t("Workout date selected"),
            type: 'success',
          });
        }}
        onCancel={() => {
          setDatePickerOpen(false);
        }}
      />

      {favoritesError ? (
        <Pressable
          style={{paddingVertical: 10}}
          onPress={() => {void refetch().catch(() => undefined);}}>
          <Text style={{color: colors.primary}}>
            {t('Could not load favorites. Tap to retry.')}
          </Text>
        </Pressable>
      ) : (
        <Pressable
          accessibilityRole="button"
          disabled={favoritesLoading}
          onPress={() => setShowFavorites(current => !current)}
          style={{
            borderWidth: 1,
            borderColor: colors.primary,
            borderRadius: 12,
            padding: 12,
            marginBottom: 12,
          }}>
          <Text style={{color: colors.primary, fontWeight: '600', textAlign: 'center'}}>
            {favoritesLoading
              ? t('Loading favorites...')
              : showFavorites
                ? t('Show all workouts')
                : '★ ' + t('Favorites') + ' (' + favoriteIds.size + ')'}
          </Text>
        </Pressable>
      )}

      <FlatList
        data={favoritesError ? workouts : visibleWorkouts}
        ListEmptyComponent={
          <Text style={globalStyles.secondary}>{t('No favorite workouts')}</Text>
        }
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <WorkoutCard
            workout={item}
            favorite={favoriteIds.has(item.id)}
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
export default observer(WorkoutsScreen);
