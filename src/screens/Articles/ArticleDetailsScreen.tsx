import {useTranslation} from 'react-i18next';
import {observer} from 'mobx-react-lite';
import React from 'react';
import {
  Text,
  ScrollView,
  Pressable,
  useWindowDimensions,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import RenderHTML from 'react-native-render-html';

import {articles} from '../../data/articles';
import {RootStackParamList} from '../../navigation/types';
import {colors, globalStyles} from '../../theme/globalStyles';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'ArticleDetails'
>;

function ArticleDetailsScreen({
  route,
  navigation,
}: Props) {
  const {t} = useTranslation();
  const {width} = useWindowDimensions();

  const article = articles.find(
    item => item.id === route.params.articleId,
  );

  if (!article) {
    return (
      <SafeAreaView style={globalStyles.screen}>
        <Text style={globalStyles.text}>
          {t("Article not found")}
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      edges={['left', 'right', 'bottom']}
      style={globalStyles.screen}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingVertical: 16,
        }}>
        <Text style={{color: colors.primary}}>
          {t(article.category)}
        </Text>

        <RenderHTML
          contentWidth={width - 32}
          source={{html: t("articleHtml" + article.id, {defaultValue: article.html})}}
          baseStyle={{
            color: colors.text,
            fontSize: 16,
          }}
          tagsStyles={{
            h2: {color: colors.primary},
            h3: {color: colors.text},
            p: {lineHeight: 24},
          }}
        />

        <Pressable
          style={{
            backgroundColor: colors.primary,
            padding: 14,
            borderRadius: 12,
            marginTop: 16,
          }}
          onPress={() =>
            navigation.navigate('WebArticle', {
              url: article.url,
              title: article.title,
            })
          }>
          <Text style={{
            color: colors.buttonText,
            textAlign: 'center',
            fontWeight: 'bold',
          }}>
            {t("Read more online")}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

export default observer(ArticleDetailsScreen);
