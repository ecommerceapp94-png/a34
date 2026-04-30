import React from 'react';
import { StyleSheet, Text, View, ViewStyle, StyleProp } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/theme/ThemeProvider';

export interface InfoRowProps {
  icon?: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  tone?: 'default' | 'success' | 'danger' | 'warning' | 'info';
  style?: StyleProp<ViewStyle>;
}

export const InfoRow: React.FC<InfoRowProps> = ({ icon, label, value, tone = 'default', style }) => {
  const { palette, spacing, typography } = useTheme();
  const toneColor = {
    default: palette.text,
    success: palette.success,
    danger: palette.danger,
    warning: palette.warning,
    info: palette.info,
  }[tone];
  return (
    <View style={[styles.row, { paddingVertical: spacing.sm }, style]}>
      {icon ? <Ionicons name={icon} size={16} color={palette.textMuted} style={{ marginRight: 10 }} /> : null}
      <Text style={[typography.caption, { color: palette.textMuted, flex: 1 }]}>{label}</Text>
      <Text style={[typography.subtitle, { color: toneColor }]}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
});

export default InfoRow;
