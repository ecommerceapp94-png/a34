import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';

import ScreenContainer from '@/components/ScreenContainer';
import GradientCard from '@/components/GradientCard';
import GlassCard from '@/components/GlassCard';
import NeumorphCard from '@/components/NeumorphCard';
import SectionHeader from '@/components/SectionHeader';
import Chip from '@/components/Chip';
import StatTile from '@/components/StatTile';
import Skeleton from '@/components/Skeleton';
import AnimatedPressable from '@/components/AnimatedPressable';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { useAppState } from '@/state/AppStateProvider';
import { CROPS, STATES, pricesForCrop, CROP_BY_ID, STATE_BY_ID } from '@/data';
import { hapticLight, hapticSelection } from '@/services/haptics';
import { mockFetch } from '@/services/mockApi';
import type { MandiStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<MandiStackParamList, 'MandiHome'>;

interface MarketSnapshot {
  cropId: string;
  cropName: string;
  cropNameHi: string;
  avg: number;
  change: number;
  changePct: number;
  trend: 'up' | 'down' | 'flat';
  high: number;
  low: number;
  color: string;
  sample: number[];
}

const GREETINGS = [
  { hour: 4, en: 'Good morning, farmer', hi: 'सुप्रभात, किसान जी' },
  { hour: 12, en: 'Good afternoon, farmer', hi: 'नमस्कार, किसान जी' },
  { hour: 17, en: 'Good evening, farmer', hi: 'शुभ संध्या, किसान जी' },
  { hour: 21, en: 'Good night, farmer', hi: 'शुभ रात्रि, किसान जी' },
];

const QUICK_ACTIONS: {
  id: string;
  label: string;
  labelHi: string;
  icon: keyof typeof Ionicons.glyphMap;
  variant: 'A' | 'B' | 'C' | 'D' | 'hero' | 'sunrise' | 'monsoon' | 'harvest';
}[] = [
  { id: 'trend', label: 'Trends', labelHi: 'रुझान', icon: 'trending-up', variant: 'A' },
  { id: 'alert', label: 'Alerts', labelHi: 'अलर्ट', icon: 'notifications', variant: 'B' },
  { id: 'nearest', label: 'Nearest', labelHi: 'नज़दीकी', icon: 'navigate', variant: 'C' },
  { id: 'top', label: 'Top Gainers', labelHi: 'टॉप बढ़त', icon: 'rocket', variant: 'D' },
  { id: 'news', label: 'Mandi News', labelHi: 'मंडी समाचार', icon: 'newspaper', variant: 'sunrise' },
  { id: 'msp', label: 'MSP Info', labelHi: 'एमएसपी', icon: 'shield-checkmark', variant: 'monsoon' },
];

export const MandiHomeScreen: React.FC = () => {
  const { palette, spacing, typography, radius } = useTheme();
  const { t, locale } = useI18n();
  const { selectedStateId, selectedCropId, priceAlerts, favorites, dispatch } = useAppState();
  const navigation = useNavigation<Nav>();
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [snapshots, setSnapshots] = useState<MarketSnapshot[]>([]);

  const greeting = useMemo(() => {
    const hr = new Date().getHours();
    const fallback = GREETINGS[1];
    const g =
      [...GREETINGS].reverse().find((it) => hr >= it.hour) ?? fallback;
    return locale === 'hi' ? g.hi : g.en;
  }, [locale]);

  const loadSnapshots = useCallback(async () => {
    setLoading(true);
    const data = await mockFetch<MarketSnapshot[]>(() => {
      return CROPS.slice(0, 18).map((c) => {
        const prices = pricesForCrop(c.id).slice(0, 3);
        const avg =
          prices.length > 0
            ? Math.round(prices.reduce((sum, p) => sum + p.avg, 0) / prices.length)
            : c.averagePrice;
        const firstChange = prices[0]?.change ?? 0;
        const firstPct = prices[0]?.changePct ?? 0;
        const trend = firstChange > 0 ? 'up' : firstChange < 0 ? 'down' : 'flat';
        return {
          cropId: c.id,
          cropName: c.name,
          cropNameHi: c.nameHi,
          avg,
          change: firstChange,
          changePct: firstPct,
          trend,
          high: Math.round(avg * 1.08),
          low: Math.round(avg * 0.92),
          color: c.color,
          sample:
            prices[0]?.history7 ??
            Array.from({ length: 7 }, () => Math.round(avg * (0.9 + Math.random() * 0.2))),
        };
      });
    }, 450);
    setSnapshots(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadSnapshots();
  }, [loadSnapshots]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    hapticLight();
    await loadSnapshots();
    setRefreshing(false);
  }, [loadSnapshots]);

  const openCrop = useCallback(
    (cropId: string) => {
      hapticSelection();
      navigation.navigate('MandiCropDetail', { cropId });
    },
    [navigation],
  );

  const changeState = useCallback(
    (id: string) => {
      dispatch({ type: 'SET_STATE', payload: id });
      Toast.show({ type: 'info', text1: `State: ${STATE_BY_ID[id]?.name}`, position: 'bottom', visibilityTime: 1500 });
    },
    [dispatch],
  );

  const changeCrop = useCallback(
    (id: string) => {
      dispatch({ type: 'SET_CROP', payload: id });
    },
    [dispatch],
  );

  const activeState = STATE_BY_ID[selectedStateId];
  const activeCrop = CROP_BY_ID[selectedCropId];

  const fastFacts = useMemo(() => {
    const totalAlerts = priceAlerts.length;
    const totalFavs = favorites.filter((f) => f.kind === 'crop' || f.kind === 'mandi').length;
    const topGainer = snapshots.slice().sort((a, b) => b.changePct - a.changePct)[0];
    const topLoser = snapshots.slice().sort((a, b) => a.changePct - b.changePct)[0];
    return { totalAlerts, totalFavs, topGainer, topLoser };
  }, [priceAlerts.length, favorites, snapshots]);

  return (
    <ScreenContainer refreshing={refreshing} onRefresh={handleRefresh}>
      <Animated.View entering={FadeInDown.duration(450)}>
        <GradientCard variant="hero" style={{ marginTop: spacing.md }} contentStyle={{ padding: spacing.xl }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>KISANX • MANDI BHAV</Text>
          <Text style={[typography.display, { color: '#FFFFFF', marginTop: 4 }]}>{greeting}</Text>
          <Text style={[typography.body, { color: 'rgba(255,255,255,0.88)', marginTop: 6 }]}>
            {t.tagline}
          </Text>
          <View style={{ flexDirection: 'row', marginTop: spacing.lg }}>
            <View style={styles.heroStat}>
              <Text style={[typography.caption, { color: 'rgba(255,255,255,0.8)' }]}>Active State</Text>
              <Text style={[typography.h3, { color: '#FFFFFF' }]}>{activeState?.name}</Text>
            </View>
            <View style={{ width: 1, backgroundColor: 'rgba(255,255,255,0.3)', marginHorizontal: spacing.md }} />
            <View style={styles.heroStat}>
              <Text style={[typography.caption, { color: 'rgba(255,255,255,0.8)' }]}>Active Crop</Text>
              <Text style={[typography.h3, { color: '#FFFFFF' }]}>{activeCrop?.name}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', marginTop: spacing.lg }}>
            <AnimatedPressable
              onPress={() => navigation.navigate('MandiCropDetail', { cropId: selectedCropId })}
              style={{
                backgroundColor: 'rgba(255,255,255,0.18)',
                paddingHorizontal: spacing.lg,
                paddingVertical: spacing.sm,
                borderRadius: radius.pill,
              }}
            >
              <Text style={[typography.button, { color: '#FFFFFF' }]}>View {activeCrop?.name} prices →</Text>
            </AnimatedPressable>
          </View>
        </GradientCard>
      </Animated.View>

      <SectionHeader title={t.selectState} subtitle={`${STATES.length} states • Tap to switch`} />
      <FlatList
        data={STATES}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: spacing.sm, paddingVertical: spacing.xs }}
        renderItem={({ item }) => (
          <View style={{ marginHorizontal: spacing.xs }}>
            <Chip
              label={locale === 'hi' ? item.nameHi : item.name}
              active={item.id === selectedStateId}
              onPress={() => changeState(item.id)}
            />
          </View>
        )}
      />

      <SectionHeader title={t.selectCrop} subtitle={`${CROPS.length} crops • Live prices`} />
      <FlatList
        data={CROPS}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: spacing.sm, paddingVertical: spacing.xs }}
        renderItem={({ item }) => (
          <View style={{ marginHorizontal: spacing.xs }}>
            <Chip
              tone="secondary"
              label={locale === 'hi' ? item.nameHi : item.name}
              active={item.id === selectedCropId}
              onPress={() => {
                changeCrop(item.id);
                openCrop(item.id);
              }}
            />
          </View>
        )}
      />

      <SectionHeader title="Market at a glance" subtitle="Top 4 quick metrics" />
      <View style={{ flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.xs }}>
        <StatTile
          label="Top gainer"
          value={fastFacts.topGainer ? `${fastFacts.topGainer.cropName}` : '—'}
          delta={fastFacts.topGainer ? `+${fastFacts.topGainer.changePct}%` : undefined}
          positive
          variant="A"
        />
        <StatTile
          label="Top loser"
          value={fastFacts.topLoser ? `${fastFacts.topLoser.cropName}` : '—'}
          delta={fastFacts.topLoser ? `${fastFacts.topLoser.changePct}%` : undefined}
          variant="C"
        />
      </View>
      <View style={{ flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.xs, marginTop: spacing.sm }}>
        <StatTile label="Active alerts" value={`${fastFacts.totalAlerts}`} caption="Tap Alerts tile below" variant="B" />
        <StatTile label="Favourites" value={`${fastFacts.totalFavs}`} caption="Your saved items" variant="D" />
      </View>

      <SectionHeader title="Quick actions" subtitle="Jump into deeper insights" />
      <View style={styles.quickGrid}>
        {QUICK_ACTIONS.map((qa) => (
          <AnimatedPressable
            key={qa.id}
            style={styles.quickItem}
            onPress={() => {
              hapticSelection();
              switch (qa.id) {
                case 'alert':
                  navigation.navigate('MandiPriceAlert', { cropId: selectedCropId, mandiId: 'mandi-00001' });
                  break;
                case 'nearest':
                  navigation.navigate('MandiMap', { cropId: selectedCropId, mandiId: 'mandi-00001' });
                  break;
                default:
                  navigation.navigate('MandiCropDetail', { cropId: selectedCropId });
              }
            }}
          >
            <GradientCard variant={qa.variant} contentStyle={{ alignItems: 'center', paddingVertical: spacing.lg }}>
              <Ionicons name={qa.icon} size={24} color="#FFFFFF" />
              <Text style={[typography.subtitle, { color: '#FFFFFF', marginTop: 6 }]}>
                {locale === 'hi' ? qa.labelHi : qa.label}
              </Text>
            </GradientCard>
          </AnimatedPressable>
        ))}
      </View>

      <SectionHeader
        title="Live mandi prices"
        subtitle="Tap a crop card to drill into mandis"
        actionLabel={t.seeAll}
        onAction={() => navigation.navigate('MandiCropDetail', { cropId: selectedCropId })}
      />

      {loading ? (
        <View>
          {[0, 1, 2, 3, 4].map((i) => (
            <View key={i} style={{ padding: spacing.md, borderRadius: radius.lg, backgroundColor: palette.surface, marginBottom: spacing.sm }}>
              <Skeleton width="60%" height={18} />
              <Skeleton width="45%" height={14} style={{ marginTop: 8 }} />
              <Skeleton width="100%" height={60} style={{ marginTop: 10 }} />
            </View>
          ))}
        </View>
      ) : (
        <View>
          {snapshots.map((snap, index) => (
            <Animated.View key={snap.cropId} entering={FadeInUp.delay(index * 30).duration(400)}>
              <AnimatedPressable
                onPress={() => openCrop(snap.cropId)}
                style={{ marginBottom: spacing.sm }}
              >
                <NeumorphCard contentStyle={{ padding: spacing.lg }}>
                  <View style={styles.priceRow}>
                    <View style={[styles.dot, { backgroundColor: snap.color }]} />
                    <View style={{ flex: 1 }}>
                      <Text style={[typography.h4, { color: palette.text }]}>
                        {locale === 'hi' ? snap.cropNameHi : snap.cropName}
                      </Text>
                      <Text style={[typography.caption, { color: palette.textMuted, marginTop: 2 }]}>
                        {t.high} ₹{snap.high.toLocaleString()} • {t.low} ₹{snap.low.toLocaleString()}
                      </Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                      <Text style={[typography.h3, { color: palette.text }]}>
                        ₹{snap.avg.toLocaleString()}
                      </Text>
                      <Text
                        style={[
                          typography.subtitle,
                          {
                            color:
                              snap.trend === 'up'
                                ? palette.success
                                : snap.trend === 'down'
                                ? palette.danger
                                : palette.textMuted,
                          },
                        ]}
                      >
                        {snap.trend === 'up' ? '▲' : snap.trend === 'down' ? '▼' : '–'} {Math.abs(snap.changePct)}%
                      </Text>
                    </View>
                  </View>
                  <View style={styles.sparkRow}>
                    {snap.sample.map((v, i) => (
                      <View
                        key={i}
                        style={{
                          flex: 1,
                          marginHorizontal: 2,
                          height: Math.max(6, (v / snap.high) * 36),
                          borderRadius: 3,
                          backgroundColor: snap.color,
                          opacity: 0.75,
                        }}
                      />
                    ))}
                  </View>
                </NeumorphCard>
              </AnimatedPressable>
            </Animated.View>
          ))}
        </View>
      )}

      <SectionHeader title="Featured mandis" subtitle="Tap to go deeper" />
      <GlassCard style={{ marginBottom: spacing.md }}>
        <Text style={[typography.body, { color: palette.text }]}>
          KisanX tracks live prices from 300+ mandis across India, updated multiple times a day. Tap any crop above to see
          mandi-wise prices, arrival quantities, and 7-day trend charts.
        </Text>
        <View style={{ flexDirection: 'row', marginTop: spacing.md, flexWrap: 'wrap', gap: spacing.sm }}>
          {['Karnal', 'Lasalgaon', 'Indore', 'Nashik'].map((m) => (
            <AnimatedPressable
              key={m}
              onPress={() => navigation.navigate('MandiCropDetail', { cropId: selectedCropId })}
              style={{
                paddingVertical: 6,
                paddingHorizontal: 14,
                borderRadius: 999,
                backgroundColor: palette.primaryMuted,
              }}
            >
              <Text style={{ color: palette.primary, fontWeight: '700' }}>{m}</Text>
            </AnimatedPressable>
          ))}
        </View>
      </GlassCard>

      <SectionHeader title="Seasonal tips" subtitle={`${activeCrop?.name} – ${activeCrop?.season}`} />
      <GlassCard style={{ marginBottom: spacing.md }}>
        <Text style={[typography.body, { color: palette.text }]}>{locale === 'hi' ? activeCrop?.tipHi : activeCrop?.tip}</Text>
      </GlassCard>

      <SectionHeader title="Need help?" subtitle="Tap the AI button to get instant tips" />
      <GlassCard style={{ marginBottom: 24 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="sparkles" color={palette.primary} size={22} />
          <Text style={[typography.subtitle, { color: palette.text, marginLeft: spacing.sm, flex: 1 }]}>
            Ask KisanX Assistant anything — prices, weather, treatments, schemes. Available 24×7.
          </Text>
        </View>
      </GlassCard>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  heroStat: { flex: 1 },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 0,
    marginHorizontal: -4,
  },
  quickItem: { width: '33.33%', padding: 4 },
  priceRow: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 12, height: 12, borderRadius: 6, marginRight: 10 },
  sparkRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: 10,
    height: 40,
  },
});

export default MandiHomeScreen;
