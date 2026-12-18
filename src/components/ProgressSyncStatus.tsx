import React from 'react';
import {Pressable, Text} from 'react-native';
import {observer} from 'mobx-react-lite';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import type {AppDispatch, RootState} from '../redux/store';
import {loadWorkoutProgress, retrySave} from '../redux/progressSlice';
import {colors, globalStyles} from '../theme/globalStyles';

function ProgressSyncStatus() {
  const {t} = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const {status, saveStatus} = useSelector((state: RootState) => state.progress);

  if (status === 'idle' || status === 'loading') {
    return <Text style={globalStyles.secondary}>{t('Loading progress...')}</Text>;
  }

  if (status === 'error' || saveStatus === 'error') {
    return (
      <Pressable
        style={{paddingVertical: 10}}
        onPress={() => {
          if (status === 'error') {
            void dispatch(loadWorkoutProgress());
          } else {
            dispatch(retrySave());
          }
        }}>
        <Text style={{color: colors.primary}}>
          {t(status === 'error' ? 'Could not load progress. Tap to retry.' :
            'Could not save progress. Tap to retry.')}
        </Text>
      </Pressable>
    );
  }

  if (saveStatus === 'saving' || saveStatus === 'saved') {
    return (
      <Text style={globalStyles.secondary}>
        {t(saveStatus === 'saving' ? 'Saving progress...' : 'Progress saved')}
      </Text>
    );
  }

  return null;
}

export default observer(ProgressSyncStatus);
