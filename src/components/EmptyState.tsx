import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/theme/ThemeProvider';
import Button from './Button';

export interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon = 'leaf-outline', title, description, actionLabel, onAction }) => {
  const { palette, typography, spacing, radius } = useTheme();
  return (
    <View style={{ alignItems: 'center', padding: spacing.xxl }}>
      <View
        style={{
          width: 72,
          height: 72,
          borderRadius: radius.pill,
          backgroundColor: palette.primaryMuted,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: spacing.lg,
        }}
      >
        <Ionicons name={icon} size={34} color={palette.primary} />
      </View>
      <Text style={[typography.h3, { color: palette.text, textAlign: 'center' }]}>{title}</Text>
      {description ? (
        <Text style={[typography.body, { color: palette.textMuted, textAlign: 'center', marginTop: 6 }]}>{description}</Text>
      ) : null}
      {actionLabel ? <Button title={actionLabel} onPress={onAction} variant="gradient" style={{ marginTop: spacing.lg }} /> : null}
    </View>
  );
};

export default EmptyState;
