import { TextStyle } from 'react-native';

export interface TypographyVariants {
  hero: TextStyle;
  display: TextStyle;
  h1: TextStyle;
  h2: TextStyle;
  h3: TextStyle;
  h4: TextStyle;
  title: TextStyle;
  subtitle: TextStyle;
  body: TextStyle;
  bodyBold: TextStyle;
  caption: TextStyle;
  captionBold: TextStyle;
  overline: TextStyle;
  button: TextStyle;
  mono: TextStyle;
}

export const typography: TypographyVariants = {
  hero: { fontSize: 40, fontWeight: '900', letterSpacing: -0.6, lineHeight: 46 },
  display: { fontSize: 32, fontWeight: '800', letterSpacing: -0.4, lineHeight: 38 },
  h1: { fontSize: 26, fontWeight: '800', letterSpacing: -0.2, lineHeight: 32 },
  h2: { fontSize: 22, fontWeight: '700', letterSpacing: -0.1, lineHeight: 28 },
  h3: { fontSize: 18, fontWeight: '700', lineHeight: 24 },
  h4: { fontSize: 16, fontWeight: '700', lineHeight: 22 },
  title: { fontSize: 16, fontWeight: '600', lineHeight: 22 },
  subtitle: { fontSize: 14, fontWeight: '600', lineHeight: 20 },
  body: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
  bodyBold: { fontSize: 14, fontWeight: '700', lineHeight: 20 },
  caption: { fontSize: 12, fontWeight: '400', lineHeight: 16 },
  captionBold: { fontSize: 12, fontWeight: '700', lineHeight: 16 },
  overline: { fontSize: 10, fontWeight: '700', letterSpacing: 1.2, textTransform: 'uppercase', lineHeight: 14 },
  button: { fontSize: 15, fontWeight: '700', letterSpacing: 0.2, lineHeight: 20 },
  mono: { fontSize: 13, fontWeight: '500', lineHeight: 18 },
};
