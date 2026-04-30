import React from 'react';
import { StyleSheet, Text, View, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import AnimatedPressable from './AnimatedPressable';

export interface ChipProps {
  label: string;
  active?: boolean;
  icon?: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  tone?: 'primary' | 'secondary' | 'danger' | 'info' | 'success' | 'warning';
}

export const Chip: React.FC<ChipProps> = ({ label, active, icon, onPress, style, tone = 'primary' }) => {
  const { palette, radius, spacing, typography } = useTheme();
  const toneMap = {
    primary: palette.primary,
    secondary: palette.secondary,
    danger: palette.danger,
    info: palette.info,
    success: palette.success,
    warning: palette.warning,
  } as const;
  const color = toneMap[tone];
  return (
    <AnimatedPressable
      onPress={onPress}
      scale={0.94}
      style={[
        {
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.xs,
          borderRadius: radius.pill,
          backgroundColor: active ? color : palette.chip,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: active ? color : palette.border,
          flexDirection: 'row',
          alignItems: 'center',
        },
        style,
      ]}
    >
      {icon ? <View style={{ marginRight: 6 }}>{icon}</View> : null}
      <Text style={[typography.subtitle, { color: active ? palette.textInverse : palette.text }]}>{label}</Text>
    </AnimatedPressable>
  );
};

export default Chip;
