import {useTranslation} from 'react-i18next';
import {settingsStore} from '../stores/SettingsStore';
import {observer} from 'mobx-react-lite';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {RootStackParamList} from './types';
import {colors} from '../theme/globalStyles';
import BottomTabs from './BottomTabs';

import WorkoutDetailsScreen from '../screens/Workouts/WorkoutDetailsScreen';
import ArticleDetailsScreen from '../screens/Articles/ArticleDetailsScreen';
import WebArticleScreen from '../screens/Articles/WebArticleScreen';
import ContactsScreen from '../screens/Contacts/ContactsScreen';

const Stack =
  createNativeStackNavigator<RootStackParamList>();

function PrivateStack() {
  const {t} = useTranslation();
  return (
    <Stack.Navigator
      screenOptions={{
        statusBarStyle: settingsStore.theme === 'dark' ? 'light' : 'dark',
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
        options={{title: t("Workout Details")}}
      />

      <Stack.Screen
        name="ArticleDetails"
        component={ArticleDetailsScreen}
        options={{title: t("Fitness Guide")}}
      />

      <Stack.Screen
        name="WebArticle"
        component={WebArticleScreen}
        options={({route}) => ({
          title: t(route.params.title, {defaultValue: route.params.title}),
        })}
      />

      <Stack.Screen
        name="Contacts"
        component={ContactsScreen}
        options={{title: t("Invite Friends")}}
      />

    </Stack.Navigator>
  );
}

export default observer(PrivateStack);
