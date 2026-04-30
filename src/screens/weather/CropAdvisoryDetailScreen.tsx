import React from 'react';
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
import { CROP_BY_ID, ADVISORY_BY_CROP, PEST_BY_ID, PESTS } from '@/data';
import type { WeatherStackParamList } from '@/navigation/types';
import { hapticSelection } from '@/services/haptics';

type Route = RouteProp<WeatherStackParamList, 'CropAdvisoryDetail'>;
type Nav = NativeStackNavigationProp<WeatherStackParamList, 'CropAdvisoryDetail'>;

export const CropAdvisoryDetailScreen: React.FC = () => {
  const { params } = useRoute<Route>();
  const nav = useNavigation<Nav>();
  const { palette, spacing, typography } = useTheme();
  const { t, locale } = useI18n();
  const crop = CROP_BY_ID[params.cropId];
  const advisory = ADVISORY_BY_CROP[params.cropId];
  const cropPests = (crop?.pests ?? []).map((p) => PESTS.find((x) => x.name === p)).filter(Boolean);

  if (!crop || !advisory) {
    return (
      <ScreenContainer>
        <HeaderBar title="Crop" />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false}>
      <HeaderBar title={locale === 'hi' ? crop.nameHi : crop.name} subtitle={`${advisory.season} • ${advisory.totalDuration} days`} />
      <View style={{ paddingHorizontal: spacing.lg }}>
        <GradientCard variant="A" contentStyle={{ padding: spacing.lg }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>ADVISORY</Text>
          <Text style={[typography.h2, { color: '#FFFFFF', marginTop: 4 }]}>
            {locale === 'hi' ? crop.nameHi : crop.name} — {advisory.totalDuration} day cycle
          </Text>
          <Text style={[typography.body, { color: 'rgba(255,255,255,0.9)', marginTop: 6 }]}>
            {locale === 'hi' ? advisory.overviewHi : advisory.overview}
          </Text>
        </GradientCard>

        <SectionHeader title="Expected yield" />
        <NeumorphCard>
          <InfoRow icon="analytics" label="Yield / acre" value={advisory.expectedYield} />
          <InfoRow icon="water" label="Water need" value={`${crop.waterRequirementMm} mm`} />
          <InfoRow icon="calendar" label="Season" value={advisory.season} />
        </NeumorphCard>

        <SectionHeader title="Input requirements" />
        <NeumorphCard>
          {advisory.inputs.map((inp) => (
            <InfoRow key={inp} icon="cube" label="Input" value={inp} />
          ))}
        </NeumorphCard>

        <SectionHeader title="Nutrient plan" />
        <NeumorphCard>
          {advisory.nutrients.map((n) => (
            <InfoRow key={n} icon="flask" label="Nutrient" value={n} />
          ))}
        </NeumorphCard>

        <SectionHeader title="Stage-wise calendar" subtitle="Day-wise action plan" />
        {advisory.steps.map((st, idx) => (
          <NeumorphCard key={st.stage} style={{ marginBottom: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name={st.icon as any} size={22} color={palette.primary} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={[typography.h4, { color: palette.text }]}>{locale === 'hi' ? st.stageHi : st.stage}</Text>
                <Text style={[typography.caption, { color: palette.textMuted, marginTop: 2 }]}>
                  Day {st.daysAfterSowing} • {st.fertilizer} • {st.irrigation}
                </Text>
              </View>
            </View>
            <Text style={[typography.body, { color: palette.text, marginTop: 8 }]}>
              {locale === 'hi' ? st.actionHi : st.action}
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
              {st.pestWatch.map((pw) => (
                <View
                  key={pw}
                  style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: palette.warningSoft }}
                >
                  <Text style={{ color: palette.warning, fontWeight: '600', fontSize: 12 }}>Watch: {pw}</Text>
                </View>
              ))}
            </View>
            {st.tips.map((tip) => (
              <Text key={tip} style={[typography.caption, { color: palette.textMuted, marginTop: 4 }]}>• {tip}</Text>
            ))}
          </NeumorphCard>
        ))}

        <SectionHeader title="Pest watch" subtitle="Common pests for this crop" />
        {cropPests.map((p) =>
          p ? (
            <AnimatedPressable
              key={p.id}
              onPress={() => {
                hapticSelection();
                nav.navigate('PestDiagnosis', { cropId: crop.id });
              }}
              style={{ marginBottom: 8 }}
            >
              <NeumorphCard>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: p.color, marginRight: 10 }} />
                  <View style={{ flex: 1 }}>
                    <Text style={[typography.subtitle, { color: palette.text }]}>
                      {locale === 'hi' ? p.nameHi : p.name}
                    </Text>
                    <Text style={[typography.caption, { color: palette.textMuted }]}>
                      Severity: {p.severity} • Symptoms: {p.symptoms.join(', ')}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={palette.textMuted} />
                </View>
              </NeumorphCard>
            </AnimatedPressable>
          ) : null,
        )}

        <Button
          title="Run AI pest diagnosis"
          variant="gradient"
          style={{ marginTop: 12, marginBottom: 24 }}
          onPress={() => nav.navigate('PestDiagnosis', { cropId: crop.id })}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default CropAdvisoryDetailScreen;
