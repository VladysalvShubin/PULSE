import React from 'react';
import {StatusBar} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {BottomSheetModalProvider} from '@gorhom/bottom-sheet';
import FlashMessage from 'react-native-flash-message';
import {CopilotProvider} from 'react-native-copilot';

import RootNavigator from './src/navigation/RootNavigator';
import {
  colors,
  initializeStyles,
} from './src/theme/globalStyles';

initializeStyles();

function App() {
  return (
    <GestureHandlerRootView
      style={{
        flex: 1,
        backgroundColor: colors.background,
      }}>
      <SafeAreaProvider>
        <BottomSheetModalProvider>
          <CopilotProvider
            overlay="svg"
            animated
            tooltipStyle={{
              backgroundColor: colors.primary,
              borderRadius: 16,
            }}>

            <StatusBar barStyle="light-content" />

            <RootNavigator />

            <FlashMessage position="top" />

          </CopilotProvider>
        </BottomSheetModalProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
