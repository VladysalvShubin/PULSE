import React from 'react';
import {SectionList, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {activities} from '../../data/activities';
import {globalStyles} from '../../theme/globalStyles';

export default function ActivityScreen() {
  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={globalStyles.screen}>
      <Text style={globalStyles.heading}>Activity</Text>

      <SectionList
        sections={activities}
        keyExtractor={item => item.id}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({section}) => (
          <Text
            style={[
              globalStyles.secondary,
              {marginBottom: 12, marginTop: 8},
            ]}>
            {section.title}
          </Text>
        )}
        renderItem={({item}) => (
          <View style={globalStyles.card}>
            <Text style={globalStyles.text}>
              {item.name}
            </Text>

            <Text style={globalStyles.secondary}>
              {item.duration} min
            </Text>
          </View>
        )}
        contentContainerStyle={{paddingBottom: 16}}
      />
    </SafeAreaView>
  );
}