import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import AnimatedPressable from './AnimatedPressable';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, actionLabel, onAction }) => {
  const { palette, spacing, typography } = useTheme();
  return (
    <View style={[styles.row, { paddingHorizontal: spacing.lg, marginTop: spacing.lg, marginBottom: spacing.sm }]}>
      <View style={{ flex: 1 }}>
        <Text style={[typography.h3, { color: palette.text }]}>{title}</Text>
        {subtitle ? <Text style={[typography.caption, { color: palette.textMuted, marginTop: 2 }]}>{subtitle}</Text> : null}
      </View>
      {actionLabel ? (
        <AnimatedPressable onPress={onAction}>
          <Text style={[typography.subtitle, { color: palette.primary }]}>{actionLabel}</Text>
        </AnimatedPressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
});

export default SectionHeader;
