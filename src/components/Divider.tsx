import React from 'react';
import { StyleSheet, View, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';

export interface DividerProps {
  style?: StyleProp<ViewStyle>;
  muted?: boolean;
}

export const Divider: React.FC<DividerProps> = ({ style, muted }) => {
  const { palette, spacing } = useTheme();
  return (
    <View
      style={[
        {
          height: StyleSheet.hairlineWidth,
          backgroundColor: muted ? palette.borderMuted : palette.border,
          marginVertical: spacing.sm,
        },
        style,
      ]}
    />
  );
};

export default Divider;
