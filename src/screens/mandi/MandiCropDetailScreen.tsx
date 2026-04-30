import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';

import ScreenContainer from '@/components/ScreenContainer';
import HeaderBar from '@/components/HeaderBar';
import GradientCard from '@/components/GradientCard';
import NeumorphCard from '@/components/NeumorphCard';
import Chip from '@/components/Chip';
import Skeleton from '@/components/Skeleton';
import Button from '@/components/Button';
import SectionHeader from '@/components/SectionHeader';
import MiniChart from '@/components/MiniChart';
import AnimatedPressable from '@/components/AnimatedPressable';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { useAppState } from '@/state/AppStateProvider';
import {
  CROP_BY_ID,
  MANDIS,
  MANDI_BY_ID,
  MANDIS_BY_STATE,
  STATE_BY_ID,
  pricesForCrop,
  MandiPrice,
  MandiInfo,
} from '@/data';
import { hapticLight, hapticSelection, hapticSuccess } from '@/services/haptics';
import { mockFetch } from '@/services/mockApi';
import type { MandiStackParamList } from '@/navigation/types';

type Route = RouteProp<MandiStackParamList, 'MandiCropDetail'>;
type Nav = NativeStackNavigationProp<MandiStackParamList, 'MandiCropDetail'>;

type SortKey = 'price_desc' | 'price_asc' | 'distance' | 'rating' | 'change';

interface Row {
  mandi: MandiInfo;
  price: MandiPrice;
}

export const MandiCropDetailScreen: React.FC = () => {
  const { params } = useRoute<Route>();
  const navigation = useNavigation<Nav>();
  const { palette, spacing, typography, radius } = useTheme();
  const { t, locale } = useI18n();
  const { selectedStateId, favorites, dispatch } = useAppState();

  const crop = CROP_BY_ID[params.cropId];
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [sort, setSort] = useState<SortKey>('price_desc');
  const [search, setSearch] = useState('');
  const [onlyState, setOnlyState] = useState(true);

  const loadRows = useCallback(async () => {
    setLoading(true);
    const data = await mockFetch<Row[]>(() => {
      const prices = pricesForCrop(params.cropId);
      const paired = prices
        .map((p) => {
          const mandi = MANDI_BY_ID[p.mandiId];
          if (!mandi) return null;
          return { mandi, price: p };
        })
        .filter(Boolean) as Row[];
      return paired;
    }, 450);
    setRows(data);
    setLoading(false);
  }, [params.cropId]);

  useEffect(() => {
    loadRows();
  }, [loadRows]);

  const filtered = useMemo(() => {
    let data = rows;
    if (onlyState) {
      data = data.filter((r) => r.mandi.stateId === selectedStateId);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(
        (r) => r.mandi.name.toLowerCase().includes(q) || r.mandi.district.toLowerCase().includes(q),
      );
    }
    data = [...data];
    switch (sort) {
      case 'price_desc':
        data.sort((a, b) => b.price.price - a.price.price);
        break;
      case 'price_asc':
        data.sort((a, b) => a.price.price - b.price.price);
        break;
      case 'distance':
        data.sort((a, b) => a.mandi.distanceKm - b.mandi.distanceKm);
        break;
      case 'rating':
        data.sort((a, b) => b.mandi.rating - a.mandi.rating);
        break;
      case 'change':
        data.sort((a, b) => b.price.change - a.price.change);
        break;
    }
    return data;
  }, [rows, sort, search, onlyState, selectedStateId]);

  const bestMandi = filtered[0];
  const averagePrice = useMemo(() => {
    if (filtered.length === 0) return 0;
    return Math.round(filtered.reduce((s, r) => s + r.price.price, 0) / filtered.length);
  }, [filtered]);

  const toggleFavoriteMandi = (row: Row) => {
    dispatch({
      type: 'TOGGLE_FAVORITE',
      payload: {
        id: row.mandi.id,
        kind: 'mandi',
        title: row.mandi.name,
        subtitle: `${row.mandi.district} • ${STATE_BY_ID[row.mandi.stateId]?.name ?? ''}`,
        createdAt: Date.now(),
      },
    });
    hapticSuccess();
    Toast.show({ type: 'success', text1: 'Favourite updated', position: 'bottom' });
  };

  const openMandi = (mandiId: string) => {
    hapticSelection();
    navigation.navigate('MandiDetail', { cropId: params.cropId, mandiId });
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    hapticLight();
    await loadRows();
    setRefreshing(false);
  };

  return (
    <ScreenContainer refreshing={refreshing} onRefresh={handleRefresh} padded={false}>
      <HeaderBar title={locale === 'hi' ? crop?.nameHi ?? '' : crop?.name ?? ''} subtitle={`${filtered.length} mandis`} rightIcon="share-outline" />

      <View style={{ paddingHorizontal: spacing.lg }}>
        <Animated.View entering={FadeInDown.duration(400)}>
          <GradientCard variant="B" contentStyle={{ padding: spacing.lg }}>
            <Text style={[typography.overline, { color: 'rgba(255,255,255,0.8)' }]}>CROP SNAPSHOT</Text>
            <Text style={[typography.display, { color: '#FFFFFF', marginTop: 4 }]}>
              ₹{averagePrice.toLocaleString()}
              <Text style={[typography.subtitle, { color: 'rgba(255,255,255,0.85)' }]}> /q (avg)</Text>
            </Text>
            <View style={{ flexDirection: 'row', marginTop: spacing.md, flexWrap: 'wrap', gap: spacing.sm }}>
              <Text style={[typography.caption, { color: '#FFFFFF' }]}>
                Season: {crop?.season} • Water: {crop?.waterRequirementMm} mm • Yield {crop?.yieldPerAcre} {crop?.yieldUnit}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', marginTop: spacing.lg }}>
              <Button
                title="Set price alert"
                variant="secondary"
                onPress={() =>
                  navigation.navigate('MandiPriceAlert', {
                    cropId: params.cropId,
                    mandiId: bestMandi?.mandi.id ?? 'mandi-00001',
                  })
                }
              />
              <View style={{ width: 8 }} />
              <Button
                title="Nearest mandi"
                variant="outline"
                onPress={() =>
                  navigation.navigate('MandiMap', {
                    cropId: params.cropId,
                    mandiId: bestMandi?.mandi.id ?? 'mandi-00001',
                  })
                }
              />
            </View>
          </GradientCard>
        </Animated.View>

        <SectionHeader title="Filter" subtitle="Sort & narrow your search" />
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View
            style={{
              flex: 1,
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: palette.surfaceAlt,
              borderRadius: radius.lg,
              paddingHorizontal: spacing.md,
            }}
          >
            <Ionicons name="search" size={18} color={palette.textMuted} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder={t.searchPlaceholder}
              placeholderTextColor={palette.textSubtle}
              style={{ flex: 1, padding: 10, color: palette.text }}
            />
          </View>
          <Chip
            label={onlyState ? 'State only' : 'All India'}
            onPress={() => setOnlyState((p) => !p)}
            active={onlyState}
            style={{ marginLeft: 8 }}
          />
        </View>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: spacing.sm }}>
          {(
            [
              ['price_desc', 'Price ↓'],
              ['price_asc', 'Price ↑'],
              ['distance', 'Distance'],
              ['rating', 'Rating'],
              ['change', 'Top Gainers'],
            ] as [SortKey, string][]
          ).map(([key, label]) => (
            <Chip key={key} label={label} active={sort === key} onPress={() => setSort(key)} tone="secondary" />
          ))}
        </View>
      </View>

      {loading ? (
        <View style={{ padding: spacing.lg }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <View
              key={i}
              style={{ padding: spacing.md, marginBottom: spacing.sm, backgroundColor: palette.surface, borderRadius: radius.lg }}
            >
              <Skeleton width="50%" />
              <Skeleton width="30%" style={{ marginTop: 6 }} />
              <Skeleton width="100%" height={36} style={{ marginTop: 10 }} />
            </View>
          ))}
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(it) => it.mandi.id}
          scrollEnabled={false}
          contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: 140 }}
          renderItem={({ item, index }) => {
            const isFav = favorites.some((f) => f.id === item.mandi.id && f.kind === 'mandi');
            const trendColor =
              item.price.trend === 'up' ? palette.success : item.price.trend === 'down' ? palette.danger : palette.textMuted;
            return (
              <Animated.View entering={FadeInDown.delay(index * 20)}>
                <AnimatedPressable style={{ marginBottom: spacing.sm }} onPress={() => openMandi(item.mandi.id)}>
                  <NeumorphCard>
                    <View style={styles.row}>
                      <View style={{ flex: 1 }}>
                        <Text style={[typography.h4, { color: palette.text }]}>{item.mandi.name}</Text>
                        <Text style={[typography.caption, { color: palette.textMuted, marginTop: 2 }]}>
                          {item.mandi.district} • {STATE_BY_ID[item.mandi.stateId]?.name} • {item.mandi.distanceKm} km
                        </Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                          <Ionicons name="star" size={14} color={palette.secondary} />
                          <Text style={[typography.caption, { color: palette.textMuted, marginLeft: 4 }]}>
                            {item.mandi.rating} ({item.mandi.reviewCount}) • {item.mandi.type}
                          </Text>
                        </View>
                      </View>
                      <View style={{ alignItems: 'flex-end' }}>
                        <Text style={[typography.h3, { color: palette.text }]}>₹{item.price.price.toLocaleString()}</Text>
                        <Text style={[typography.subtitle, { color: trendColor }]}>
                          {item.price.trend === 'up' ? '▲' : item.price.trend === 'down' ? '▼' : '—'} {Math.abs(item.price.changePct)}%
                        </Text>
                        <Text style={[typography.caption, { color: palette.textMuted, marginTop: 2 }]}>Arrival {item.price.arrival}q</Text>
                      </View>
                    </View>
                    <MiniChart data={item.price.history7} height={50} width={300} />
                    <View style={{ flexDirection: 'row', marginTop: 6 }}>
                      <AnimatedPressable onPress={() => toggleFavoriteMandi(item)}>
                        <Ionicons
                          name={isFav ? 'heart' : 'heart-outline'}
                          size={18}
                          color={isFav ? palette.danger : palette.textMuted}
                        />
                      </AnimatedPressable>
                      <View style={{ flex: 1 }} />
                      <AnimatedPressable
                        onPress={() =>
                          navigation.navigate('MandiPriceAlert', { cropId: params.cropId, mandiId: item.mandi.id })
                        }
                      >
                        <Text style={[typography.subtitle, { color: palette.primary }]}>Set alert →</Text>
                      </AnimatedPressable>
                    </View>
                  </NeumorphCard>
                </AnimatedPressable>
              </Animated.View>
            );
          }}
        />
      )}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
});

export default MandiCropDetailScreen;
