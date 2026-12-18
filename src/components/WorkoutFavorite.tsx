import React from 'react';
import {ActivityIndicator, Pressable, Text, View} from 'react-native';
import {useMutation, useQuery} from '@apollo/client/react';
import {observer} from 'mobx-react-lite';
import {useTranslation} from 'react-i18next';
import {showMessage} from 'react-native-flash-message';
import {
  GET_FAVORITES,
  SET_FAVORITE,
  FavoritesData,
  SetFavoriteData,
  SetFavoriteVariables,
} from '../apollo/favorites';
import {colors, globalStyles} from '../theme/globalStyles';

function WorkoutFavorite({workoutId}: {workoutId: string}) {
  const {t} = useTranslation();
  const {data, loading, error, refetch} = useQuery<FavoritesData>(
    GET_FAVORITES,
    {fetchPolicy: 'cache-first'},
  );
  const [setFavorite, mutation] =
    useMutation<SetFavoriteData, SetFavoriteVariables>(SET_FAVORITE);

  const favorite = data?.workoutFavorites.find(item => item.id === workoutId);
  const isFavorite = favorite?.isFavorite ?? false;

  async function toggle(simulateFailure = false) {
    if (!favorite || mutation.loading) return;
    const next = !isFavorite;
    try {
      await setFavorite({
        variables: {
          id: workoutId,
          isFavorite: next,
          simulateFailure,
        },
        optimisticResponse: {
          setFavorite: {
            __typename: 'WorkoutFavorite',
            id: workoutId,
            isFavorite: next,
          },
        },
      });
    } catch {
      showMessage({
        message: t('Favorite update failed'),
        description: t('Changes rolled back'),
        type: 'warning',
      });
    }
  }

  if (loading && !favorite) {
    return (
      <View style={globalStyles.card}>
        <ActivityIndicator color={colors.primary} />
        <Text style={globalStyles.secondary}>{t('Loading favorites...')}</Text>
      </View>
    );
  }

  if (error || !favorite) {
    return (
      <Pressable
        style={globalStyles.card}
        onPress={() => {void refetch().catch(() => undefined);}}>
        <Text style={{color: colors.primary}}>
          {t('Could not load favorites. Tap to retry.')}
        </Text>
      </Pressable>
    );
  }

  return (
    <View style={globalStyles.card}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{selected: isFavorite, disabled: mutation.loading}}
        disabled={mutation.loading}
        onPress={() => {void toggle();}}
        style={{
          padding: 14,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: colors.primary,
          backgroundColor: isFavorite ? colors.primary : colors.surface,
        }}>
        <Text style={{
          textAlign: 'center',
          fontWeight: 'bold',
          color: isFavorite ? colors.buttonText : colors.primary,
        }}>
          {isFavorite ? '★ ' : '☆ '}
          {t(isFavorite ? 'Remove from favorites' : 'Add to favorites')}
        </Text>
      </Pressable>

      {mutation.loading && (
        <Text style={[globalStyles.secondary, {marginTop: 8}]}>
          {t('Saving favorite...')}
        </Text>
      )}

      {__DEV__ && (
        <Pressable
          disabled={mutation.loading}
          onPress={() => {void toggle(true);}}
          style={{paddingVertical: 12, opacity: mutation.loading ? 0.5 : 1}}>
          <Text style={[globalStyles.secondary, {textAlign: 'center'}]}>
            {t('Test optimistic rollback')}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

export default observer(WorkoutFavorite);
