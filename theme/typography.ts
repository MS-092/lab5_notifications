import { Platform } from 'react-native';

export const Typography = {
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
    xxxl: 40,
  },
  weights: {
    regular: '400',
    medium: '500',
    bold: '700',
    black: '900',
  } as const,
  fonts: Platform.select({
    ios: {
      regular: 'System',
      bold: 'System',
    },
    android: {
      regular: 'sans-serif',
      bold: 'sans-serif-bold',
    },
    default: {
      regular: 'sans-serif',
      bold: 'sans-serif-bold',
    },
  }),
};

export default Typography;
