import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

import ScreenContainer from '@/components/ScreenContainer';
import GradientCard from '@/components/GradientCard';
import GlassCard from '@/components/GlassCard';
import NeumorphCard from '@/components/NeumorphCard';
import SectionHeader from '@/components/SectionHeader';
import Chip from '@/components/Chip';
import Skeleton from '@/components/Skeleton';
import AnimatedPressable from '@/components/AnimatedPressable';
import Button from '@/components/Button';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { useAppState } from '@/state/AppStateProvider';
import { PRODUCTS, ProductInfo } from '@/data';
import { hapticSelection, hapticLight } from '@/services/haptics';
import { mockFetch } from '@/services/mockApi';
import type { MarketStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<MarketStackParamList, 'MarketHome'>;

const CATEGORIES: { key: ProductInfo['category'] | 'all'; label: string; labelHi: string; icon: keyof typeof import('@expo/vector-icons').Ionicons['glyphMap'] }[] = [
  { key: 'all', label: 'All', labelHi: 'सभी', icon: 'grid' },
  { key: 'seed', label: 'Seeds', labelHi: 'बीज', icon: 'leaf' },
  { key: 'fertilizer', label: 'Fertilizer', labelHi: 'उर्वरक', icon: 'flask' },
  { key: 'pesticide', label: 'Pesticide', labelHi: 'कीटनाशक', icon: 'bug' },
  { key: 'tool', label: 'Tools', labelHi: 'उपकरण', icon: 'construct' },
  { key: 'machinery', label: 'Machinery', labelHi: 'मशीन', icon: 'car-sport' },
  { key: 'irrigation', label: 'Irrigation', labelHi: 'सिंचाई', icon: 'water' },
];

export const MarketHomeScreen: React.FC = () => {
  const { palette, spacing, typography, radius } = useTheme();
  const { t, locale } = useI18n();
  const nav = useNavigation<Nav>();
  const { cart } = useAppState();
  const [cat, setCat] = useState<ProductInfo['category'] | 'all'>('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  React.useEffect(() => {
    mockFetch(() => true, 450).then(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return PRODUCTS.filter(
      (p) =>
        (cat === 'all' || p.category === cat) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          (locale === 'hi' && p.nameHi.includes(q))),
    ).slice(0, 30);
  }, [cat, search, locale]);

  const bestSellers = useMemo(() => PRODUCTS.filter((p) => p.bestSeller).slice(0, 8), []);
  const discounted = useMemo(() => PRODUCTS.filter((p) => p.discount > 25).slice(0, 6), []);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <ScreenContainer
      refreshing={refreshing}
      onRefresh={async () => {
        setRefreshing(true);
        hapticLight();
        await new Promise((r) => setTimeout(r, 500));
        setRefreshing(false);
      }}
    >
      <Animated.View entering={FadeInDown.duration(400)}>
        <GradientCard variant="harvest" contentStyle={{ padding: spacing.xl }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>KISANX • MARKET</Text>
          <Text style={[typography.display, { color: '#FFFFFF', marginTop: 4 }]}>
            {PRODUCTS.length}+ products
          </Text>
          <Text style={[typography.body, { color: 'rgba(255,255,255,0.9)', marginTop: 6 }]}>
            Seeds, fertilizer, pesticide, tools, irrigation — all verified brands. Free delivery above ₹999.
          </Text>
          <View style={{ flexDirection: 'row', marginTop: spacing.md }}>
            <Button title={`${t.cart} (${cartCount})`} variant="secondary" onPress={() => nav.navigate('Cart')} />
          </View>
        </GradientCard>
      </Animated.View>

      <SectionHeader title="Categories" />
      <FlatList
        data={CATEGORIES}
        keyExtractor={(c) => c.key}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <AnimatedPressable style={{ marginHorizontal: 6 }} onPress={() => setCat(item.key)}>
            <View
              style={{
                width: 78,
                alignItems: 'center',
                padding: 10,
                borderRadius: radius.xl,
                backgroundColor: cat === item.key ? palette.primary : palette.surface,
              }}
            >
              <Ionicons name={item.icon as any} size={22} color={cat === item.key ? '#FFFFFF' : palette.primary} />
              <Text
                style={[typography.caption, { color: cat === item.key ? '#FFFFFF' : palette.text, marginTop: 4 }]}
                numberOfLines={1}
              >
                {locale === 'hi' ? item.labelHi : item.label}
              </Text>
            </View>
          </AnimatedPressable>
        )}
      />

      <SectionHeader title={t.searchPlaceholder} />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: palette.surfaceAlt,
          borderRadius: 14,
          paddingHorizontal: 12,
        }}
      >
        <Ionicons name="search" size={18} color={palette.textMuted} />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Hybrid wheat, neem oil…"
          placeholderTextColor={palette.textSubtle}
          style={{ flex: 1, padding: 10, color: palette.text }}
        />
      </View>

      <SectionHeader title={t.bestSellers} actionLabel={t.seeAll} />
      <FlatList
        data={bestSellers}
        keyExtractor={(p) => p.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <AnimatedPressable
            style={{ width: 200, marginHorizontal: 6 }}
            onPress={() => {
              hapticSelection();
              nav.navigate('ProductDetail', { productId: item.id });
            }}
          >
            <NeumorphCard>
              <View style={{ height: 80, borderRadius: 10, backgroundColor: item.color, alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name="pricetag" size={28} color="#FFFFFF" />
              </View>
              <Text style={[typography.subtitle, { color: palette.text, marginTop: 8 }]} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={[typography.caption, { color: palette.textMuted }]} numberOfLines={1}>
                {item.brand}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                <Text style={[typography.h4, { color: palette.text }]}>₹{item.price}</Text>
                <Text style={[typography.caption, { color: palette.textMuted, marginLeft: 6 }]}>★ {item.rating}</Text>
              </View>
            </NeumorphCard>
          </AnimatedPressable>
        )}
      />

      <SectionHeader title="Top deals" />
      {discounted.map((p) => (
        <AnimatedPressable
          key={p.id}
          style={{ marginBottom: 8 }}
          onPress={() => nav.navigate('ProductDetail', { productId: p.id })}
        >
          <NeumorphCard>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 48, height: 48, borderRadius: 10, backgroundColor: p.color }} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={[typography.subtitle, { color: palette.text }]}>{p.name}</Text>
                <Text style={[typography.caption, { color: palette.textMuted }]}>{p.brand} • {p.unit}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={[typography.h4, { color: palette.text }]}>₹{p.price}</Text>
                <View style={{ backgroundColor: palette.successSoft, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2, marginTop: 2 }}>
                  <Text style={{ color: palette.success, fontWeight: '700', fontSize: 12 }}>-{p.discount}%</Text>
                </View>
              </View>
            </View>
          </NeumorphCard>
        </AnimatedPressable>
      ))}

      <SectionHeader title="All products" subtitle={`${filtered.length} results`} />
      {loading
        ? [0, 1, 2, 3].map((i) => (
            <View key={i} style={{ padding: 14, backgroundColor: palette.surface, borderRadius: 14, marginBottom: 8 }}>
              <Skeleton />
              <Skeleton width="60%" style={{ marginTop: 6 }} />
              <Skeleton width="40%" style={{ marginTop: 6 }} />
            </View>
          ))
        : filtered.map((p) => (
            <AnimatedPressable
              key={p.id}
              style={{ marginBottom: 8 }}
              onPress={() => nav.navigate('ProductDetail', { productId: p.id })}
            >
              <NeumorphCard>
                <View style={{ flexDirection: 'row' }}>
                  <View style={{ width: 60, height: 60, borderRadius: 10, backgroundColor: p.color }} />
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={[typography.subtitle, { color: palette.text }]}>{p.name}</Text>
                    <Text style={[typography.caption, { color: palette.textMuted }]}>{p.brand} • {p.size}</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                      <Text style={[typography.h4, { color: palette.text }]}>₹{p.price}</Text>
                      <Text
                        style={[
                          typography.caption,
                          { textDecorationLine: 'line-through', color: palette.textMuted, marginLeft: 6 },
                        ]}
                      >
                        ₹{p.mrp}
                      </Text>
                      <Text style={[typography.caption, { color: palette.success, marginLeft: 6 }]}>★ {p.rating}</Text>
                    </View>
                  </View>
                </View>
              </NeumorphCard>
            </AnimatedPressable>
          ))}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default MarketHomeScreen;
