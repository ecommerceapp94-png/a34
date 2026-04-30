import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme/ThemeProvider';

export type GradientVariant = 'A' | 'B' | 'C' | 'D' | 'hero' | 'sunrise' | 'monsoon' | 'harvest';

export interface GradientCardProps {
  variant?: GradientVariant;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  borderless?: boolean;
  children?: React.ReactNode;
}

export const GradientCard: React.FC<GradientCardProps> = ({
  variant = 'A',
  style,
  contentStyle,
  borderless,
  children,
}) => {
  const { palette, radius } = useTheme();
  const colorsMap: Record<GradientVariant, string[]> = {
    A: palette.gradientA,
    B: palette.gradientB,
    C: palette.gradientC,
    D: palette.gradientD,
    hero: palette.gradientHero,
    sunrise: palette.gradientSunrise,
    monsoon: palette.gradientMonsoon,
    harvest: palette.gradientHarvest,
  };
  const colors = colorsMap[variant];
  return (
    <View style={[styles.wrap, { borderRadius: radius.xl, borderColor: palette.glassBorder, borderWidth: borderless ? 0 : StyleSheet.hairlineWidth }, style]}>
      <LinearGradient colors={colors as any} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.inner, { borderRadius: radius.xl }]}>
        <View style={[styles.content, contentStyle]}>{children}</View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { overflow: 'hidden' },
  inner: { width: '100%' },
  content: { padding: 16 },
});

export default GradientCard;
