import React from 'react';
import {StatusBar} from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import HomeScreen from './src/screens/Home/HomeScreen';

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={{flex: 1, backgroundColor: '#101210'}}>
        <StatusBar barStyle="light-content" />
        <HomeScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;