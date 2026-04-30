import React from 'react';
import { StyleSheet, Text, View, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import GradientCard from './GradientCard';

export interface StatTileProps {
  label: string;
  value: string;
  delta?: string;
  positive?: boolean;
  caption?: string;
  style?: StyleProp<ViewStyle>;
  variant?: 'A' | 'B' | 'C' | 'D' | 'hero' | 'sunrise' | 'monsoon' | 'harvest';
}

export const StatTile: React.FC<StatTileProps> = ({ label, value, delta, positive, caption, style, variant = 'A' }) => {
  const { palette, typography, spacing } = useTheme();
  return (
    <GradientCard variant={variant} style={[styles.tile, style]} contentStyle={{ padding: spacing.lg }}>
      <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>{label}</Text>
      <Text style={[typography.display, { color: '#FFFFFF', marginTop: 4 }]}>{value}</Text>
      {delta ? (
        <Text style={[typography.subtitle, { color: positive ? '#CCF4D6' : '#FBD5D2', marginTop: 4 }]}>{delta}</Text>
      ) : null}
      {caption ? <Text style={[typography.caption, { color: 'rgba(255,255,255,0.8)', marginTop: 4 }]}>{caption}</Text> : null}
    </GradientCard>
  );
};

const styles = StyleSheet.create({
  tile: { flex: 1, minHeight: 110 },
});

export default StatTile;
