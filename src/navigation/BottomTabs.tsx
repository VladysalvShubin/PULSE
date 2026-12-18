import {useTranslation} from 'react-i18next';
import {observer} from 'mobx-react-lite';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {BottomTabParamList} from './types';
import {colors} from '../theme/globalStyles';
import TabIcon from '../components/TabIcon';

import HomeScreen from '../screens/Home/HomeScreen';
import WorkoutsScreen from '../screens/Workouts/WorkoutsScreen';
import ActivityScreen from '../screens/Activity/ActivityScreen';
import ProgressScreen from '../screens/Progress/ProgressScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';

const Tab = createBottomTabNavigator<BottomTabParamList>();

function BottomTabs() {
  const {t} = useTranslation();
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.secondary,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
        },
        tabBarLabelStyle: {
          fontSize: 11,
        },
        tabBarIcon: ({color, size}) => (
          <TabIcon name={route.name} color={color} size={size} />
        ),
      })}>
      <Tab.Screen options={{title: t('home')}} name="Home" component={HomeScreen} />
      <Tab.Screen options={{title: t('workouts')}} name="Workouts" component={WorkoutsScreen} />
      <Tab.Screen options={{title: t('activity')}} name="Activity" component={ActivityScreen} />
      <Tab.Screen options={{title: t('progress')}} name="Progress" component={ProgressScreen} />
      <Tab.Screen options={{title: t('profile')}} name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
export default observer(BottomTabs);
