import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import AnimatedPressable from './AnimatedPressable';

export interface HeaderBarProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRight?: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({ title, subtitle, onBack, rightIcon, onRight }) => {
  const { palette, spacing, typography } = useTheme();
  const navigation = useNavigation();
  const { t } = useI18n();
  const handleBack = onBack ?? (() => navigation.goBack());
  return (
    <View style={[styles.row, { paddingHorizontal: spacing.lg, paddingVertical: spacing.md }]}>
      <AnimatedPressable
        onPress={handleBack}
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: palette.surface,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: palette.border,
        }}
      >
        <Ionicons name="chevron-back" size={20} color={palette.text} />
      </AnimatedPressable>
      <View style={{ flex: 1, marginHorizontal: spacing.md }}>
        <Text style={[typography.h3, { color: palette.text }]} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={[typography.caption, { color: palette.textMuted }]} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {rightIcon ? (
        <AnimatedPressable
          onPress={onRight}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: palette.surface,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: palette.border,
          }}
        >
          <Ionicons name={rightIcon} size={20} color={palette.text} />
        </AnimatedPressable>
      ) : (
        <View style={{ width: 40 }} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
});

export default HeaderBar;
