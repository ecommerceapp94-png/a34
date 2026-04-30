import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';

import ScreenContainer from '@/components/ScreenContainer';
import HeaderBar from '@/components/HeaderBar';
import GradientCard from '@/components/GradientCard';
import GlassCard from '@/components/GlassCard';
import NeumorphCard from '@/components/NeumorphCard';
import SectionHeader from '@/components/SectionHeader';
import Button from '@/components/Button';
import Skeleton from '@/components/Skeleton';
import Chip from '@/components/Chip';
import AnimatedPressable from '@/components/AnimatedPressable';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { CROP_BY_ID, PESTS, PestInfo } from '@/data';
import { hapticMedium, hapticSuccess } from '@/services/haptics';
import { mockFetch } from '@/services/mockApi';
import type { WeatherStackParamList } from '@/navigation/types';

type Route = RouteProp<WeatherStackParamList, 'PestDiagnosis'>;
type Nav = NativeStackNavigationProp<WeatherStackParamList, 'PestDiagnosis'>;

export const PestDiagnosisScreen: React.FC = () => {
  const { params } = useRoute<Route>();
  const nav = useNavigation<Nav>();
  const { palette, spacing, typography } = useTheme();
  const { t, locale } = useI18n();
  const crop = CROP_BY_ID[params.cropId];
  const [loading, setLoading] = useState(false);
  const [diagnosis, setDiagnosis] = useState<null | { pest: PestInfo; confidence: number }[]>(null);
  const [uploadedLabel, setUploadedLabel] = useState<string | null>(null);

  const mockUpload = async (tag: string) => {
    setUploadedLabel(tag);
    setLoading(true);
    hapticMedium();
    const result = await mockFetch(() => {
      const pool = PESTS.filter((p) => p.cropsAffected.includes(crop?.id ?? 'wheat'));
      const candidates = (pool.length > 0 ? pool : PESTS).slice(0, 3);
      return candidates.map((pest, idx) => ({ pest, confidence: 85 - idx * 8 + Math.floor(Math.random() * 6) }));
    }, 1200);
    setDiagnosis(result);
    setLoading(false);
    hapticSuccess();
  };

  return (
    <ScreenContainer padded={false}>
      <HeaderBar title={t.pestDiagnosis} subtitle={locale === 'hi' ? crop?.nameHi : crop?.name} />
      <View style={{ paddingHorizontal: spacing.lg }}>
        <GradientCard variant="sunrise" contentStyle={{ padding: spacing.lg }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>{t.uploadPhoto}</Text>
          <Text style={[typography.h2, { color: '#FFFFFF', marginTop: 4 }]}>AI pest detection</Text>
          <Text style={[typography.body, { color: 'rgba(255,255,255,0.9)', marginTop: 6 }]}>
            Upload or pick a sample photo of affected leaves — our mock model will suggest likely pests with IPM treatments.
          </Text>
        </GradientCard>

        <SectionHeader title="Choose a sample" subtitle="Mock image selector" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {['Yellowing leaf', 'Leaf curl', 'Black spots', 'Webbing under', 'Wilting stem', 'White powder'].map((tag) => (
            <Chip key={tag} label={tag} active={uploadedLabel === tag} onPress={() => mockUpload(tag)} />
          ))}
        </View>

        <SectionHeader title="Diagnosis" />
        {loading ? (
          <NeumorphCard>
            <Skeleton width="70%" />
            <Skeleton width="50%" style={{ marginTop: 8 }} />
            <Skeleton width="90%" height={40} style={{ marginTop: 12 }} />
          </NeumorphCard>
        ) : diagnosis ? (
          <View>
            {diagnosis.map(({ pest, confidence }, idx) => (
              <Animated.View key={pest.id} entering={FadeIn.delay(idx * 100)}>
                <AnimatedPressable
                  style={{ marginBottom: 8 }}
                  onPress={() => nav.navigate('TreatmentDetail', { pestId: pest.id })}
                >
                  <NeumorphCard>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: 21,
                          backgroundColor: pest.color,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Ionicons name="bug" size={22} color="#FFFFFF" />
                      </View>
                      <View style={{ flex: 1, marginLeft: 12 }}>
                        <Text style={[typography.h4, { color: palette.text }]}>
                          {locale === 'hi' ? pest.nameHi : pest.name}
                        </Text>
                        <Text style={[typography.caption, { color: palette.textMuted }]}>
                          Severity {pest.severity} • {pest.symptoms[0]}
                        </Text>
                      </View>
                      <View style={{ alignItems: 'flex-end' }}>
                        <Text style={[typography.h3, { color: palette.primary }]}>{confidence}%</Text>
                        <Text style={[typography.caption, { color: palette.textMuted }]}>confidence</Text>
                      </View>
                    </View>
                  </NeumorphCard>
                </AnimatedPressable>
              </Animated.View>
            ))}
            <Button
              title="View nearest treatment shops"
              variant="outline"
              onPress={() => nav.navigate('TreatmentDetail', { pestId: diagnosis[0].pest.id })}
              style={{ marginTop: 12, marginBottom: 20 }}
            />
          </View>
        ) : (
          <GlassCard>
            <Text style={[typography.body, { color: palette.text }]}>
              Pick a sample photo above to run a mock diagnosis. Our AI returns up to 3 candidate pests sorted by confidence.
            </Text>
          </GlassCard>
        )}
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default PestDiagnosisScreen;
