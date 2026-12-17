import React from 'react';
import {Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {globalStyles} from '../../theme/globalStyles';

export default function ProfileScreen() {
  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={globalStyles.screen}>
      <Text style={globalStyles.heading}>Profile</Text>

      <View style={globalStyles.card}>
        <Text style={globalStyles.text}>PULSE Athlete</Text>
        <Text style={globalStyles.secondary}>Fitness enthusiast</Text>
      </View>

      <View style={globalStyles.card}>
        <Text style={globalStyles.text}>Account settings</Text>
      </View>

      <View style={globalStyles.card}>
        <Text style={globalStyles.text}>Appearance</Text>
      </View>

      <View style={globalStyles.card}>
        <Text style={globalStyles.text}>Notifications</Text>
      </View>
    </SafeAreaView>
  );
}