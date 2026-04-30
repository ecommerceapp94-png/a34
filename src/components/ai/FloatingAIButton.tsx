import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { useAppState } from '@/state/AppStateProvider';
import AnimatedPressable from '@/components/AnimatedPressable';
import GradientCard from '@/components/GradientCard';
import Button from '@/components/Button';
import { hapticMedium, hapticSuccess } from '@/services/haptics';

const MOCK_ANSWERS = [
  'Aapke khet mein wheat ke liye yeh hafta sowing ke liye acha hai — min temperature 18°C aur humidity 60% target karein.',
  'Mandi prices mein last 7 days mein ~4% upward trend dikh raha hai; agar aap 10 din aur wait karein to behtar price mil sakta hai.',
  'Pest detection indicates possible aphid attack. Use neem oil 3% spray at evening, 2 cycles over 5 days.',
  'For PM-KISAN eligibility, make sure Aadhaar linked with land records. Next installment likely in April cycle.',
  'Irrigation schedule suggests 40mm in next 5 days. Avoid irrigation tomorrow morning (rain expected).',
  'Organic urea alternative: neem-coated urea + vermicompost 2:1 ratio for wheat tillering phase.',
  'Kisan Credit Card renewal typically takes 7-10 working days. Carry land records & last 6 months bank statement.',
  'Mandi nearby with best price: Lasalgaon for onion (4120 Rs/quintal). Distance ~32 km via NH-50.',
];

export const FloatingAIButton: React.FC = () => {
  const { palette, spacing, radius, typography } = useTheme();
  const { t } = useI18n();
  const { aiHistory, dispatch } = useAppState();
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const modalRef = useRef<BottomSheetModal>(null);

  const snapPoints = useMemo(() => ['55%', '90%'], []);
  const pulse = useSharedValue(0);

  const open = useCallback(() => {
    hapticMedium();
    pulse.value = withSequence(
      withTiming(1, { duration: 160 }),
      withTiming(0, { duration: 220 }),
    );
    modalRef.current?.present();
  }, [pulse]);

  const send = useCallback(() => {
    if (!input.trim()) return;
    const question = input.trim();
    dispatch({
      type: 'PUSH_AI_MESSAGE',
      payload: { id: `u-${Date.now()}`, role: 'user', body: question, createdAt: Date.now() },
    });
    setInput('');
    setThinking(true);
    setTimeout(() => {
      const answer = MOCK_ANSWERS[Math.floor(Math.random() * MOCK_ANSWERS.length)];
      dispatch({
        type: 'PUSH_AI_MESSAGE',
        payload: { id: `a-${Date.now()}`, role: 'assistant', body: answer, createdAt: Date.now() },
      });
      setThinking(false);
      hapticSuccess();
    }, 850);
  }, [input, dispatch]);

  React.useEffect(() => {
    pulse.value = withRepeat(withTiming(1, { duration: 1400 }), -1, true);
  }, [pulse]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + pulse.value * 0.06 }],
    shadowOpacity: 0.35 + pulse.value * 0.15,
  }));

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} opacity={0.55} />,
    [],
  );

  return (
    <>
      <AnimatedPressable onPress={open} style={styles.fabWrap}>
        <Animated.View style={[styles.fab, { shadowColor: palette.primary }, pulseStyle]}>
          <GradientCard variant="hero" borderless style={styles.fabInner} contentStyle={{ padding: 0, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="sparkles" size={26} color="#FFFFFF" />
          </GradientCard>
        </Animated.View>
      </AnimatedPressable>
      <BottomSheetModal
        ref={modalRef}
        snapPoints={snapPoints}
        backdropComponent={renderBackdrop}
        backgroundStyle={{ backgroundColor: palette.surface }}
        handleIndicatorStyle={{ backgroundColor: palette.border }}
      >
        <View style={{ flex: 1, paddingHorizontal: spacing.lg }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingBottom: spacing.md }}>
            <Ionicons name="sparkles" size={20} color={palette.primary} />
            <Text style={[typography.h3, { color: palette.text, marginLeft: spacing.sm }]}>{t.aiAssistant}</Text>
            <View style={{ flex: 1 }} />
            <AnimatedPressable onPress={() => dispatch({ type: 'CLEAR_AI_HISTORY' })}>
              <Text style={[typography.subtitle, { color: palette.textMuted }]}>Reset</Text>
            </AnimatedPressable>
          </View>
          <BottomSheetScrollView contentContainerStyle={{ paddingVertical: spacing.md }}>
            {aiHistory.length === 0 ? (
              <View style={{ paddingVertical: spacing.lg }}>
                <Text style={[typography.body, { color: palette.textMuted }]}>{t.aiPlaceholder}</Text>
              </View>
            ) : (
              aiHistory.map((m) => (
                <View
                  key={m.id}
                  style={{
                    alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '86%',
                    backgroundColor: m.role === 'user' ? palette.primary : palette.surfaceAlt,
                    padding: spacing.md,
                    borderRadius: radius.lg,
                    marginVertical: 4,
                  }}
                >
                  <Text style={[typography.body, { color: m.role === 'user' ? palette.textInverse : palette.text }]}>{m.body}</Text>
                </View>
              ))
            )}
            {thinking ? (
              <View
                style={{
                  alignSelf: 'flex-start',
                  backgroundColor: palette.surfaceAlt,
                  paddingHorizontal: spacing.md,
                  paddingVertical: spacing.sm,
                  borderRadius: radius.lg,
                  marginVertical: 4,
                }}
              >
                <Text style={[typography.caption, { color: palette.textMuted }]}>KisanX is thinking…</Text>
              </View>
            ) : null}
          </BottomSheetScrollView>
          <View
            style={{
              flexDirection: 'row',
              paddingVertical: spacing.md,
              borderTopWidth: StyleSheet.hairlineWidth,
              borderColor: palette.border,
              alignItems: 'center',
            }}
          >
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder={t.aiPlaceholder}
              placeholderTextColor={palette.textSubtle}
              style={{
                flex: 1,
                backgroundColor: palette.surfaceAlt,
                padding: spacing.md,
                borderRadius: radius.lg,
                color: palette.text,
              }}
              multiline
            />
            <Button title="Send" variant="gradient" onPress={send} style={{ marginLeft: spacing.sm }} />
          </View>
        </View>
      </BottomSheetModal>
    </>
  );
};

const styles = StyleSheet.create({
  fabWrap: {
    position: 'absolute',
    right: 16,
    bottom: Platform.select({ ios: 100, default: 86 }),
    zIndex: 30,
  },
  fab: {
    width: 60,
    height: 60,
    borderRadius: 30,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 8,
    overflow: 'hidden',
  },
  fabInner: { flex: 1, borderRadius: 30, alignItems: 'center', justifyContent: 'center', width: 60, height: 60 },
});

export default FloatingAIButton;
