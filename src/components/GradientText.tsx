import React from 'react';
import {View, Text, StyleSheet, TextProps} from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';

type GradientTextProps = TextProps & {
  colors: string[];
};

function GradientText({
  colors,
  children,
  style,
  ...props
}: GradientTextProps) {
  return (
    <View style={styles.container}>
      <Text {...props} style={[style, styles.hidden]}>
        {children}
      </Text>

      <MaskedView
        style={StyleSheet.absoluteFill}
        maskElement={
          <View style={styles.maskContainer}>
            <Text {...props} style={[style, styles.mask]}>
              {children}
            </Text>
          </View>
        }>
        <LinearGradient
          colors={colors}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          style={styles.gradient}
        />
      </MaskedView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignSelf: 'center',
  },
  maskContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mask: {
    color: '#000000',
  },
  hidden: {
    opacity: 0,
  },
  gradient: {
    flex: 1,
  },
});

export default GradientText;