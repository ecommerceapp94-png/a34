import React from 'react';
import { RefreshControl, ScrollView, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/theme/ThemeProvider';

export interface ScreenContainerProps {
  children: React.ReactNode;
  scroll?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
  contentStyle?: StyleProp<ViewStyle>;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
  padded?: boolean;
  testID?: string;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  scroll = true,
  refreshing,
  onRefresh,
  contentStyle,
  edges = ['top'],
  padded = true,
  testID,
}) => {
  const { palette, spacing } = useTheme();
  const Inner = scroll ? ScrollView : View;
  const innerProps = scroll
    ? {
        contentContainerStyle: [
          padded ? { paddingHorizontal: spacing.lg, paddingBottom: 140 } : { paddingBottom: 140 },
          contentStyle,
        ],
        refreshControl: onRefresh ? <RefreshControl refreshing={!!refreshing} onRefresh={onRefresh} tintColor={palette.primary} /> : undefined,
        showsVerticalScrollIndicator: false as const,
      }
    : {
        style: [
          { flex: 1 },
          padded ? { paddingHorizontal: spacing.lg, paddingBottom: 140 } : { paddingBottom: 140 },
          contentStyle,
        ],
      };
  return (
    <SafeAreaView edges={edges} style={[styles.safe, { backgroundColor: palette.background }]} testID={testID}>
      <Inner {...(innerProps as any)}>{children}</Inner>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
});

export default ScreenContainer;
