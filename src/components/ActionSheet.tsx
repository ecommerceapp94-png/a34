import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/theme/ThemeProvider';
import AnimatedPressable from './AnimatedPressable';

export interface ActionItem {
  id: string;
  label: string;
  description?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  tone?: 'default' | 'danger' | 'success';
  onPress: () => void;
}

export interface ActionSheetRef {
  present: () => void;
  dismiss: () => void;
}

export interface ActionSheetProps {
  title?: string;
  subtitle?: string;
  items: ActionItem[];
}

export const ActionSheet = forwardRef<ActionSheetRef, ActionSheetProps>(({ title, subtitle, items }, ref) => {
  const { palette, spacing, typography, radius } = useTheme();
  const modalRef = useRef<BottomSheetModal>(null);

  useImperativeHandle(ref, () => ({
    present: () => modalRef.current?.present(),
    dismiss: () => modalRef.current?.dismiss(),
  }));

  const renderBackdrop = React.useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} opacity={0.55} />,
    [],
  );

  return (
    <BottomSheetModal
      ref={modalRef}
      snapPoints={['45%', '75%']}
      backdropComponent={renderBackdrop}
      backgroundStyle={{ backgroundColor: palette.surface }}
      handleIndicatorStyle={{ backgroundColor: palette.border }}
    >
      <BottomSheetScrollView contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl }}>
        {title ? <Text style={[typography.h3, { color: palette.text }]}>{title}</Text> : null}
        {subtitle ? (
          <Text style={[typography.body, { color: palette.textMuted, marginTop: 4, marginBottom: spacing.md }]}>{subtitle}</Text>
        ) : null}
        {items.map((item) => {
          const tone =
            item.tone === 'danger' ? palette.danger : item.tone === 'success' ? palette.success : palette.text;
          return (
            <AnimatedPressable
              key={item.id}
              onPress={() => {
                modalRef.current?.dismiss();
                item.onPress();
              }}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: spacing.md,
                paddingHorizontal: spacing.md,
                backgroundColor: palette.surfaceAlt,
                borderRadius: radius.lg,
                marginBottom: spacing.sm,
                borderWidth: StyleSheet.hairlineWidth,
                borderColor: palette.border,
              }}
            >
              {item.icon ? (
                <View
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 19,
                    backgroundColor: palette.primaryMuted,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: spacing.md,
                  }}
                >
                  <Ionicons name={item.icon} size={20} color={palette.primary} />
                </View>
              ) : null}
              <View style={{ flex: 1 }}>
                <Text style={[typography.subtitle, { color: tone }]}>{item.label}</Text>
                {item.description ? (
                  <Text style={[typography.caption, { color: palette.textMuted, marginTop: 2 }]}>{item.description}</Text>
                ) : null}
              </View>
              <Ionicons name="chevron-forward" size={18} color={palette.textMuted} />
            </AnimatedPressable>
          );
        })}
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
});

ActionSheet.displayName = 'ActionSheet';

export default ActionSheet;
