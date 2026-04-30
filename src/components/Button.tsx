import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View, ViewStyle, StyleProp } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme/ThemeProvider';
import AnimatedPressable from './AnimatedPressable';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'gradient';

export interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  loading?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  block?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  leading,
  trailing,
  loading,
  disabled,
  size = 'md',
  block,
  style,
}) => {
  const { palette, radius, spacing, typography } = useTheme();
  const sizeMap = {
    sm: { paddingVertical: spacing.xs, paddingHorizontal: spacing.md, fontSize: 13 },
    md: { paddingVertical: spacing.md, paddingHorizontal: spacing.lg, fontSize: 15 },
    lg: { paddingVertical: spacing.lg, paddingHorizontal: spacing.xl, fontSize: 17 },
  }[size];
  const base: ViewStyle = {
    borderRadius: radius.lg,
    paddingVertical: sizeMap.paddingVertical,
    paddingHorizontal: sizeMap.paddingHorizontal,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: disabled ? 0.55 : 1,
    alignSelf: block ? 'stretch' : 'flex-start',
  };
  const labelColor = variant === 'outline' || variant === 'ghost' ? palette.primary : palette.textInverse;

  if (variant === 'gradient') {
    return (
      <AnimatedPressable onPress={onPress} disabled={disabled || loading} style={[{ alignSelf: block ? 'stretch' : 'flex-start' }, style]}>
        <LinearGradient
          colors={palette.gradientA as any}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[base, { borderRadius: radius.pill }]}
        >
          {leading ? <View style={{ marginRight: 8 }}>{leading}</View> : null}
          {loading ? (
            <ActivityIndicator color={palette.textInverse} />
          ) : (
            <Text style={[typography.button, { color: palette.textInverse, fontSize: sizeMap.fontSize }]}>{title}</Text>
          )}
          {trailing ? <View style={{ marginLeft: 8 }}>{trailing}</View> : null}
        </LinearGradient>
      </AnimatedPressable>
    );
  }

  const bg = {
    primary: palette.primary,
    secondary: palette.secondary,
    outline: 'transparent',
    ghost: 'transparent',
    danger: palette.danger,
  }[variant as Exclude<ButtonVariant, 'gradient'>];

  return (
    <AnimatedPressable
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        base,
        {
          backgroundColor: bg,
          borderWidth: variant === 'outline' ? StyleSheet.hairlineWidth : 0,
          borderColor: variant === 'outline' ? palette.primary : 'transparent',
        },
        style,
      ]}
    >
      {leading ? <View style={{ marginRight: 8 }}>{leading}</View> : null}
      {loading ? (
        <ActivityIndicator color={labelColor} />
      ) : (
        <Text style={[typography.button, { color: labelColor, fontSize: sizeMap.fontSize }]}>{title}</Text>
      )}
      {trailing ? <View style={{ marginLeft: 8 }}>{trailing}</View> : null}
    </AnimatedPressable>
  );
};

export default Button;
