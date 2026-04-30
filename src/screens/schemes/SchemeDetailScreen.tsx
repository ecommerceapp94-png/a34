import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import ScreenContainer from '@/components/ScreenContainer';
import HeaderBar from '@/components/HeaderBar';
import GradientCard from '@/components/GradientCard';
import NeumorphCard from '@/components/NeumorphCard';
import GlassCard from '@/components/GlassCard';
import SectionHeader from '@/components/SectionHeader';
import Button from '@/components/Button';
import InfoRow from '@/components/InfoRow';
import AnimatedPressable from '@/components/AnimatedPressable';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { SCHEME_BY_ID } from '@/data';
import type { SchemeStackParamList } from '@/navigation/types';

type Route = RouteProp<SchemeStackParamList, 'SchemeDetail'>;
type Nav = NativeStackNavigationProp<SchemeStackParamList, 'SchemeDetail'>;

export const SchemeDetailScreen: React.FC = () => {
  const { params } = useRoute<Route>();
  const nav = useNavigation<Nav>();
  const { palette, spacing, typography } = useTheme();
  const { t, locale } = useI18n();
  const scheme = SCHEME_BY_ID[params.schemeId];
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!scheme) {
    return (
      <ScreenContainer>
        <HeaderBar title="Scheme" />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false}>
      <HeaderBar title={locale === 'hi' ? scheme.titleHi : scheme.title} subtitle={scheme.ministry} />
      <View style={{ paddingHorizontal: spacing.lg }}>
        <GradientCard variant="A" contentStyle={{ padding: spacing.lg }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>OVERVIEW</Text>
          <Text style={[typography.h2, { color: '#FFFFFF', marginTop: 4 }]}>{locale === 'hi' ? scheme.titleHi : scheme.title}</Text>
          <Text style={[typography.body, { color: 'rgba(255,255,255,0.9)', marginTop: 6 }]}>
            {locale === 'hi' ? scheme.summaryHi : scheme.summary}
          </Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: spacing.md }}>
            <Button
              title={t.apply}
              variant="secondary"
              onPress={() => nav.navigate('SchemeApplyForm', { schemeId: scheme.id })}
            />
            <Button title="Helpline" variant="outline" onPress={() => {}} />
          </View>
        </GradientCard>

        <SectionHeader title={t.eligibility} subtitle="Confirm you meet all conditions" />
        <NeumorphCard>
          {scheme.eligibility.map((e) => (
            <View key={e} style={{ flexDirection: 'row', marginVertical: 4 }}>
              <Ionicons name="checkmark-circle" size={16} color={palette.success} />
              <Text style={[typography.body, { color: palette.text, marginLeft: 8 }]}>{e}</Text>
            </View>
          ))}
        </NeumorphCard>

        <SectionHeader title={t.benefits} subtitle={`${scheme.benefits.length} benefits`} />
        {scheme.benefits.map((b, idx) => (
          <NeumorphCard key={idx} style={{ marginBottom: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: palette.primaryMuted,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name={b.icon as any} size={20} color={palette.primary} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={[typography.subtitle, { color: palette.text }]}>
                  {locale === 'hi' ? b.titleHi : b.title}
                </Text>
                <Text style={[typography.caption, { color: palette.textMuted }]}>{b.description}</Text>
              </View>
            </View>
          </NeumorphCard>
        ))}

        <SectionHeader title={t.documents} subtitle="Keep these ready" />
        <NeumorphCard>
          {scheme.documents.map((d) => (
            <InfoRow key={d} icon="document" label="Doc" value={d} />
          ))}
        </NeumorphCard>

        <SectionHeader title="Timeline" subtitle="Typical journey" />
        <NeumorphCard contentStyle={{ padding: 0 }}>
          {scheme.timelineSteps.map((s, idx) => (
            <View
              key={s}
              style={{
                flexDirection: 'row',
                paddingHorizontal: spacing.md,
                paddingVertical: spacing.sm,
                borderBottomWidth: idx === scheme.timelineSteps.length - 1 ? 0 : StyleSheet.hairlineWidth,
                borderColor: palette.borderMuted,
              }}
            >
              <View
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  backgroundColor: palette.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ color: '#FFFFFF', fontWeight: '800' }}>{idx + 1}</Text>
              </View>
              <Text style={[typography.body, { color: palette.text, marginLeft: 12, flex: 1 }]}>{s}</Text>
            </View>
          ))}
        </NeumorphCard>

        <SectionHeader title="FAQs" />
        {scheme.faqs.map((f, idx) => (
          <AnimatedPressable
            key={idx}
            onPress={() => setOpenFaq(openFaq === idx ? null : idx)}
            style={{ marginBottom: 6 }}
          >
            <NeumorphCard>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="help-circle" size={18} color={palette.primary} />
                <Text style={[typography.subtitle, { color: palette.text, marginLeft: 8, flex: 1 }]}>{f.q}</Text>
                <Ionicons name={openFaq === idx ? 'chevron-up' : 'chevron-down'} size={16} color={palette.textMuted} />
              </View>
              {openFaq === idx ? (
                <Text style={[typography.body, { color: palette.textMuted, marginTop: 8 }]}>{f.a}</Text>
              ) : null}
            </NeumorphCard>
          </AnimatedPressable>
        ))}

        <Button
          title="Start application"
          variant="gradient"
          block
          style={{ marginTop: 16, marginBottom: 28 }}
          onPress={() => nav.navigate('SchemeApplyForm', { schemeId: scheme.id })}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default SchemeDetailScreen;
