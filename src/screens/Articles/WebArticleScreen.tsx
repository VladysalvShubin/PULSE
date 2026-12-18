import {observer} from 'mobx-react-lite';
import React from 'react';
import {ActivityIndicator, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {WebView} from 'react-native-webview';

import {RootStackParamList} from '../../navigation/types';
import {colors} from '../../theme/globalStyles';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'WebArticle'
>;

function WebArticleScreen({route}: Props) {
  return (
    <SafeAreaView
      edges={['left', 'right', 'bottom']}
      style={{flex: 1, backgroundColor: colors.background}}>
      <WebView
        source={{uri: route.params.url}}
        originWhitelist={['https://*']}
        startInLoadingState
        renderLoading={() => (
          <View style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: colors.background,
          }}>
            <ActivityIndicator
              size="large"
              color={colors.primary}
            />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

export default observer(WebArticleScreen);
