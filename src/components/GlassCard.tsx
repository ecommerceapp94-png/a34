import React from 'react';
import { Platform, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTheme } from '@/theme/ThemeProvider';

export interface GlassCardProps {
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  intensity?: number;
  children?: React.ReactNode;
}

export const GlassCard: React.FC<GlassCardProps> = ({ style, contentStyle, intensity = 40, children }) => {
  const { palette, radius, isDark } = useTheme();
  return (
    <View
      style={[
        {
          borderRadius: radius.xl,
          overflow: 'hidden',
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: palette.glassBorder,
          backgroundColor: palette.glassFill,
        },
        style,
      ]}
    >
      {Platform.OS !== 'web' ? (
        <BlurView tint={isDark ? 'dark' : 'light'} intensity={intensity} style={StyleSheet.absoluteFill} />
      ) : null}
      <View style={[{ padding: 16 }, contentStyle]}>{children}</View>
    </View>
  );
};

export default GlassCard;
