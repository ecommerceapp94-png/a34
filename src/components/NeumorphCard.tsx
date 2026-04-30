import React from 'react';
import { Platform, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';

export interface NeumorphCardProps {
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  inset?: boolean;
  children?: React.ReactNode;
}

export const NeumorphCard: React.FC<NeumorphCardProps> = ({ style, contentStyle, inset, children }) => {
  const { palette, radius } = useTheme();
  const shadowColor = inset ? palette.neumorphDark : palette.neumorphDark;
  return (
    <View
      style={[
        styles.base,
        {
          borderRadius: radius.xl,
          backgroundColor: palette.surface,
          shadowColor,
          ...(Platform.OS === 'android' ? { elevation: inset ? 1 : 4 } : null),
        },
        style,
      ]}
    >
      <View style={[{ padding: 16 }, contentStyle]}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    shadowOpacity: 0.25,
    shadowOffset: { width: 4, height: 6 },
    shadowRadius: 10,
  },
});

export default NeumorphCard;
