export interface ColorPalette {
  name: string;
  background: string;
  backgroundAlt: string;
  surface: string;
  surfaceAlt: string;
  surfaceMuted: string;
  card: string;
  cardAlt: string;
  border: string;
  borderMuted: string;
  text: string;
  textMuted: string;
  textSubtle: string;
  textInverse: string;
  primary: string;
  primaryDark: string;
  primaryLight: string;
  primaryMuted: string;
  secondary: string;
  secondaryDark: string;
  secondaryLight: string;
  accent: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
  info: string;
  infoSoft: string;
  overlay: string;
  overlayStrong: string;
  shadow: string;
  highlight: string;
  gradientA: [string, string];
  gradientB: [string, string];
  gradientC: [string, string];
  gradientD: [string, string];
  gradientHero: [string, string, string];
  gradientSunrise: [string, string, string];
  gradientMonsoon: [string, string, string];
  gradientHarvest: [string, string, string];
  glassBorder: string;
  glassFill: string;
  neumorphLight: string;
  neumorphDark: string;
  chip: string;
  chipActive: string;
  ripple: string;
}

export const lightPalette: ColorPalette = {
  name: 'light',
  background: '#F3F6F1',
  backgroundAlt: '#ECF2E7',
  surface: '#FFFFFF',
  surfaceAlt: '#F7FAF5',
  surfaceMuted: '#EDF2E8',
  card: '#FFFFFF',
  cardAlt: '#F0F5EC',
  border: '#D8E2D0',
  borderMuted: '#E6ECE0',
  text: '#0F2417',
  textMuted: '#3E5244',
  textSubtle: '#6A7A6F',
  textInverse: '#FFFFFF',
  primary: '#0B7A3B',
  primaryDark: '#074B25',
  primaryLight: '#1AA356',
  primaryMuted: '#C9E5D3',
  secondary: '#E8A62B',
  secondaryDark: '#B87D0D',
  secondaryLight: '#F2C054',
  accent: '#0E7C86',
  success: '#1A8F4C',
  successSoft: '#D9F0E2',
  warning: '#C87A0A',
  warningSoft: '#FBE8C3',
  danger: '#B7302A',
  dangerSoft: '#FADBD9',
  info: '#1F6FAD',
  infoSoft: '#D3E4F2',
  overlay: 'rgba(10, 25, 18, 0.35)',
  overlayStrong: 'rgba(10, 25, 18, 0.65)',
  shadow: 'rgba(15, 36, 23, 0.15)',
  highlight: 'rgba(255, 255, 255, 0.75)',
  gradientA: ['#0B7A3B', '#1AA356'],
  gradientB: ['#0E7C86', '#34B6BE'],
  gradientC: ['#E8A62B', '#F7C870'],
  gradientD: ['#8E44AD', '#C39BD3'],
  gradientHero: ['#0B7A3B', '#1AA356', '#A9D9B5'],
  gradientSunrise: ['#F7C870', '#E8A62B', '#D06A00'],
  gradientMonsoon: ['#1F6FAD', '#34B6BE', '#A0E7EA'],
  gradientHarvest: ['#B87D0D', '#E8A62B', '#F2E0A6'],
  glassBorder: 'rgba(255, 255, 255, 0.65)',
  glassFill: 'rgba(255, 255, 255, 0.45)',
  neumorphLight: '#FFFFFF',
  neumorphDark: '#D4DCCE',
  chip: '#E6ECE0',
  chipActive: '#0B7A3B',
  ripple: 'rgba(11, 122, 59, 0.18)',
};

export const darkPalette: ColorPalette = {
  name: 'dark',
  background: '#071A12',
  backgroundAlt: '#0B2419',
  surface: '#0F2A1E',
  surfaceAlt: '#12331F',
  surfaceMuted: '#173D28',
  card: '#12321F',
  cardAlt: '#183F26',
  border: '#20523A',
  borderMuted: '#1A4430',
  text: '#EAF7EE',
  textMuted: '#B9D3C2',
  textSubtle: '#84A291',
  textInverse: '#07150E',
  primary: '#27C66B',
  primaryDark: '#13A453',
  primaryLight: '#6BE29A',
  primaryMuted: '#143E25',
  secondary: '#F7C870',
  secondaryDark: '#E8A62B',
  secondaryLight: '#FFE0A0',
  accent: '#34B6BE',
  success: '#27C66B',
  successSoft: '#0F3823',
  warning: '#F2B24A',
  warningSoft: '#3E2D0B',
  danger: '#F06A62',
  dangerSoft: '#3C1815',
  info: '#5FB1E8',
  infoSoft: '#0F2A3E',
  overlay: 'rgba(0, 0, 0, 0.55)',
  overlayStrong: 'rgba(0, 0, 0, 0.8)',
  shadow: 'rgba(0, 0, 0, 0.6)',
  highlight: 'rgba(255, 255, 255, 0.08)',
  gradientA: ['#0F6D38', '#27C66B'],
  gradientB: ['#0B4C54', '#34B6BE'],
  gradientC: ['#8C5C0A', '#F7C870'],
  gradientD: ['#5B2A7A', '#C39BD3'],
  gradientHero: ['#072018', '#0F6D38', '#27C66B'],
  gradientSunrise: ['#3C2200', '#8C5C0A', '#F7C870'],
  gradientMonsoon: ['#072030', '#1F6FAD', '#34B6BE'],
  gradientHarvest: ['#3C2200', '#B87D0D', '#F2E0A6'],
  glassBorder: 'rgba(255, 255, 255, 0.12)',
  glassFill: 'rgba(255, 255, 255, 0.06)',
  neumorphLight: '#1B3F2A',
  neumorphDark: '#05140D',
  chip: '#163826',
  chipActive: '#27C66B',
  ripple: 'rgba(39, 198, 107, 0.25)',
};

export type ThemeMode = 'light' | 'dark' | 'system';
