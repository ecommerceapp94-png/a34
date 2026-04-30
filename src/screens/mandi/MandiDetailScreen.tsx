import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import ScreenContainer from '@/components/ScreenContainer';
import HeaderBar from '@/components/HeaderBar';
import GradientCard from '@/components/GradientCard';
import NeumorphCard from '@/components/NeumorphCard';
import SectionHeader from '@/components/SectionHeader';
import MiniChart from '@/components/MiniChart';
import BarChart from '@/components/BarChart';
import InfoRow from '@/components/InfoRow';
import GlassCard from '@/components/GlassCard';
import Button from '@/components/Button';
import AnimatedPressable from '@/components/AnimatedPressable';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { CROP_BY_ID, MANDI_BY_ID, STATE_BY_ID, priceFor, pricesForMandi } from '@/data';
import type { MandiStackParamList } from '@/navigation/types';
import { hapticSelection } from '@/services/haptics';

type Route = RouteProp<MandiStackParamList, 'MandiDetail'>;
type Nav = NativeStackNavigationProp<MandiStackParamList, 'MandiDetail'>;

export const MandiDetailScreen: React.FC = () => {
  const { params } = useRoute<Route>();
  const navigation = useNavigation<Nav>();
  const { palette, spacing, typography } = useTheme();
  const { t, locale } = useI18n();

  const crop = CROP_BY_ID[params.cropId];
  const mandi = MANDI_BY_ID[params.mandiId];
  const state = mandi ? STATE_BY_ID[mandi.stateId] : undefined;
  const price = priceFor(params.mandiId, params.cropId);

  const otherCrops = useMemo(() => pricesForMandi(params.mandiId).slice(0, 8), [params.mandiId]);

  const bars = useMemo(
    () =>
      (price?.history7 ?? []).map((v, i) => ({
        label: `D${i + 1}`,
        value: v,
      })),
    [price],
  );

  if (!mandi || !crop) {
    return (
      <ScreenContainer>
        <HeaderBar title="Mandi" />
        <Text style={[typography.body, { color: palette.textMuted, padding: spacing.lg }]}>Mandi not found.</Text>
      </ScreenContainer>
    );
  }

  const trendColor = price?.trend === 'up' ? palette.success : price?.trend === 'down' ? palette.danger : palette.textMuted;

  return (
    <ScreenContainer padded={false}>
      <HeaderBar
        title={mandi.name}
        subtitle={`${mandi.district} • ${state?.name}`}
        rightIcon="share-outline"
      />
      <View style={{ paddingHorizontal: spacing.lg }}>
        <GradientCard variant="monsoon" contentStyle={{ padding: spacing.lg }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>{t.priceTrend}</Text>
          <Text style={[typography.display, { color: '#FFFFFF', marginTop: 4 }]}>
            ₹{price?.price.toLocaleString() ?? '—'} <Text style={[typography.subtitle, { color: 'rgba(255,255,255,0.85)' }]}>/q</Text>
          </Text>
          <Text style={[typography.subtitle, { color: 'rgba(255,255,255,0.9)', marginTop: 4 }]}>
            {price?.trend === 'up' ? '▲' : price?.trend === 'down' ? '▼' : '—'} {Math.abs(price?.changePct ?? 0)}% vs prev close
          </Text>
          <View style={{ marginTop: spacing.md, backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 12, padding: spacing.sm }}>
            <MiniChart data={price?.history7 ?? [1, 2, 3, 4, 5, 6, 7]} stroke="#FFFFFF" fill="#FFFFFF" height={110} width={300} showDots />
          </View>
        </GradientCard>

        <SectionHeader title="7-day comparison" subtitle="Daily modal price" />
        <NeumorphCard>
          <BarChart data={bars} height={180} width={320} />
        </NeumorphCard>

        <SectionHeader title="Mandi details" />
        <NeumorphCard>
          <InfoRow icon="location" label="Address" value={mandi.address} />
          <InfoRow icon="time" label="Open hours" value={mandi.openHours} />
          <InfoRow icon="call" label="Contact" value={`${mandi.contactPerson} • ${mandi.phone}`} />
          <InfoRow icon="business" label="Mandi type" value={mandi.type} />
          <InfoRow icon="star" label="Rating" value={`${mandi.rating} (${mandi.reviewCount})`} />
          <InfoRow icon="navigate" label="Distance" value={`${mandi.distanceKm} km`} />
          <InfoRow icon="calendar" label="Last updated" value={mandi.lastUpdated} />
        </NeumorphCard>

        <SectionHeader title="Facilities" subtitle="Available at this mandi" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {mandi.facilities.map((f) => (
            <View
              key={f}
              style={{
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 999,
                backgroundColor: palette.primaryMuted,
              }}
            >
              <Text style={{ color: palette.primary, fontWeight: '600' }}>{f}</Text>
            </View>
          ))}
        </View>

        <SectionHeader title="Other crops at this mandi" actionLabel="See all" />
        {otherCrops.map((p) => {
          const c = CROP_BY_ID[p.cropId];
          if (!c) return null;
          return (
            <AnimatedPressable
              key={p.cropId}
              onPress={() => {
                hapticSelection();
                navigation.navigate('MandiDetail', { cropId: p.cropId, mandiId: params.mandiId });
              }}
              style={{ marginBottom: spacing.sm }}
            >
              <NeumorphCard>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 18,
                      backgroundColor: c.color,
                      marginRight: spacing.md,
                    }}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={[typography.h4, { color: palette.text }]}>{locale === 'hi' ? c.nameHi : c.name}</Text>
                    <Text style={[typography.caption, { color: palette.textMuted }]}>
                      Arrival {p.arrival}q • {c.season}
                    </Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={[typography.h3, { color: palette.text }]}>₹{p.price.toLocaleString()}</Text>
                    <Text
                      style={[
                        typography.subtitle,
                        { color: p.trend === 'up' ? palette.success : p.trend === 'down' ? palette.danger : palette.textMuted },
                      ]}
                    >
                      {p.trend === 'up' ? '▲' : '▼'} {Math.abs(p.changePct)}%
                    </Text>
                  </View>
                </View>
              </NeumorphCard>
            </AnimatedPressable>
          );
        })}

        <SectionHeader title="Useful actions" />
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Button
            title={t.setAlert}
            variant="gradient"
            onPress={() =>
              navigation.navigate('MandiPriceAlert', { cropId: params.cropId, mandiId: params.mandiId })
            }
          />
          <Button
            title={t.getDirections}
            variant="outline"
            onPress={() => navigation.navigate('MandiMap', { cropId: params.cropId, mandiId: params.mandiId })}
          />
        </View>

        <GlassCard style={{ marginTop: spacing.lg, marginBottom: spacing.xl }}>
          <Text style={[typography.body, { color: palette.text }]}>
            Price: {price?.trend === 'up' ? 'climbing' : price?.trend === 'down' ? 'softening' : 'stable'} based on 7-day data.
            Arrival {price?.arrival ?? 0} quintal — {(price?.arrival ?? 0) > 1000 ? 'high supply' : 'moderate supply'}.
          </Text>
          <Text style={[typography.caption, { color: palette.textMuted, marginTop: 6 }]}>
            Tip: If your produce quality grade is A, expect 3-5% premium over modal price.
          </Text>
        </GlassCard>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default MandiDetailScreen;
