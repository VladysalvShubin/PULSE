import {Platform} from 'react-native';

const inter = Platform.OS === 'ios' ? 'Inter18pt' : 'Inter_18pt';

export const fonts = {
  headingBold: 'BarlowCondensed-Bold',
  headingSemiBold: 'BarlowCondensed-SemiBold',

  regular: `${inter}-Regular`,
  medium: `${inter}-Medium`,
  semiBold: `${inter}-SemiBold`,
  bold: `${inter}-Bold`,
};