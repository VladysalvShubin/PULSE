import React from 'react';
import {Provider} from 'react-redux';
import {ApolloProvider} from '@apollo/client/react';
import {apolloClient} from './src/apollo/client';
import {store} from './src/redux/store';
import {loadWorkoutProgress} from './src/redux/progressSlice';
import {useTranslation} from 'react-i18next';
import i18n from './src/localization/i18n';
import {StatusBar} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {BottomSheetModalProvider} from '@gorhom/bottom-sheet';
import FlashMessage from 'react-native-flash-message';
import {CopilotProvider} from 'react-native-copilot';
import {observer} from 'mobx-react-lite';

import RootNavigator from './src/navigation/RootNavigator';
import {settingsStore} from './src/stores/SettingsStore';
import {
  colors,
  initializeStyles,
} from './src/theme/globalStyles';

initializeStyles();

const App = observer(function App() {
  const {t} = useTranslation(undefined, {i18n});

  React.useEffect(() => {
    void store.dispatch(loadWorkoutProgress());
  }, []);
  return (
    <Provider store={store}>
    <ApolloProvider client={apolloClient}>
    <GestureHandlerRootView
      style={{
        flex: 1,
        backgroundColor: colors.background,
      }}>
      <SafeAreaProvider>
        <BottomSheetModalProvider>
          <CopilotProvider
            overlay="svg"
            labels={{
              skip: t('Skip'),
              previous: t('Previous'),
              next: t('Next'),
              finish: t('Finish'),
            }}
            animated
            tooltipStyle={{
              backgroundColor: colors.primary,
              borderRadius: 16,
            }}>

            <StatusBar
              barStyle={
                settingsStore.theme === 'dark'
                  ? 'light-content'
                  : 'dark-content'
              }
            />

            <RootNavigator />

            <FlashMessage position="top" />

          </CopilotProvider>
        </BottomSheetModalProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
    </ApolloProvider>
    </Provider>
  );
});

export default App;