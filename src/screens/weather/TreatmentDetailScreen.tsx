import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import ScreenContainer from '@/components/ScreenContainer';
import HeaderBar from '@/components/HeaderBar';
import GradientCard from '@/components/GradientCard';
import NeumorphCard from '@/components/NeumorphCard';
import GlassCard from '@/components/GlassCard';
import SectionHeader from '@/components/SectionHeader';
import InfoRow from '@/components/InfoRow';
import Button from '@/components/Button';
import AnimatedPressable from '@/components/AnimatedPressable';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { PEST_BY_ID, PRODUCTS } from '@/data';
import type { WeatherStackParamList } from '@/navigation/types';
import { hapticSelection } from '@/services/haptics';

type Route = RouteProp<WeatherStackParamList, 'TreatmentDetail'>;

export const TreatmentDetailScreen: React.FC = () => {
  const { params } = useRoute<Route>();
  const nav = useNavigation();
  const { palette, spacing, typography } = useTheme();
  const { t, locale } = useI18n();
  const pest = PEST_BY_ID[params.pestId];

  const recommendedProducts = React.useMemo(
    () => PRODUCTS.filter((p) => p.category === 'pesticide').slice(0, 6),
    [],
  );
  const shops = React.useMemo(
    () => [
      { name: 'Bhumi Krishi Kendra', distance: 3.2, phone: '+91 9000000001', rating: 4.6 },
      { name: 'Agri Bazaar', distance: 5.8, phone: '+91 9000000002', rating: 4.4 },
      { name: 'KVK Village Centre', distance: 12.0, phone: '+91 9000000003', rating: 4.8 },
      { name: 'Kisan Seva Sahakari', distance: 17.5, phone: '+91 9000000004', rating: 4.3 },
    ],
    [],
  );

  if (!pest) {
    return (
      <ScreenContainer>
        <HeaderBar title="Treatment" />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false}>
      <HeaderBar title={locale === 'hi' ? pest.nameHi : pest.name} subtitle={`Severity: ${pest.severity}`} />
      <View style={{ paddingHorizontal: spacing.lg }}>
        <GradientCard variant="harvest" contentStyle={{ padding: spacing.lg }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.9)' }]}>{t.treatment}</Text>
          <Text style={[typography.h2, { color: '#FFFFFF', marginTop: 4 }]}>
            {locale === 'hi' ? pest.nameHi : pest.name}
          </Text>
          <Text style={[typography.body, { color: 'rgba(255,255,255,0.9)', marginTop: 6 }]}>
            {locale === 'hi' ? pest.descriptionHi : pest.description}
          </Text>
        </GradientCard>

        <SectionHeader title="Symptoms" />
        <NeumorphCard>
          {(locale === 'hi' ? pest.symptomsHi : pest.symptoms).map((s) => (
            <View key={s} style={{ flexDirection: 'row', marginVertical: 4 }}>
              <Ionicons name="checkmark-circle" size={16} color={palette.success} />
              <Text style={[typography.body, { color: palette.text, marginLeft: 8 }]}>{s}</Text>
            </View>
          ))}
        </NeumorphCard>

        <SectionHeader title="Organic treatment" subtitle="IPM-friendly options" />
        <NeumorphCard>
          {pest.organicTreatment.map((o) => (
            <InfoRow key={o} icon="leaf" label="Organic" value={o} />
          ))}
        </NeumorphCard>

        <SectionHeader title="Chemical treatment" subtitle="Use with precaution" />
        <NeumorphCard>
          {pest.chemicalTreatment.map((c) => (
            <InfoRow key={c} icon="flask" label="Chemical" value={c} tone="warning" />
          ))}
        </NeumorphCard>

        <SectionHeader title="Preventive measures" />
        <NeumorphCard>
          {pest.preventiveMeasures.map((p) => (
            <InfoRow key={p} icon="shield-checkmark" label="Prevention" value={p} tone="info" />
          ))}
        </NeumorphCard>

        <SectionHeader title="Recommended products" subtitle="From marketplace" />
        {recommendedProducts.map((p) => (
          <AnimatedPressable
            key={p.id}
            style={{ marginBottom: 8 }}
            onPress={() => {
              hapticSelection();
              nav.navigate('MarketTab' as never, { screen: 'ProductDetail', params: { productId: p.id } } as never);
            }}
          >
            <NeumorphCard>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: p.color, marginRight: 12 }} />
                <View style={{ flex: 1 }}>
                  <Text style={[typography.subtitle, { color: palette.text }]}>{p.name}</Text>
                  <Text style={[typography.caption, { color: palette.textMuted }]}>
                    {p.brand} • ★ {p.rating}
                  </Text>
                </View>
                <Text style={[typography.h4, { color: palette.text }]}>₹{p.price}</Text>
              </View>
            </NeumorphCard>
          </AnimatedPressable>
        ))}

        <SectionHeader title="Nearby shops" />
        {shops.map((s) => (
          <NeumorphCard key={s.name} style={{ marginBottom: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="location" size={18} color={palette.primary} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={[typography.subtitle, { color: palette.text }]}>{s.name}</Text>
                <Text style={[typography.caption, { color: palette.textMuted }]}>
                  {s.distance} km • ★ {s.rating} • {s.phone}
                </Text>
              </View>
              <Button title={t.call} variant="outline" onPress={() => {}} />
            </View>
          </NeumorphCard>
        ))}

        <GlassCard style={{ marginTop: 12, marginBottom: 28 }}>
          <Text style={[typography.body, { color: palette.text }]}>
            Tip: Always rotate chemical active ingredients to prevent resistance. Prefer biological options first, and keep a 7-day re-entry interval after spraying.
          </Text>
        </GlassCard>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default TreatmentDetailScreen;
