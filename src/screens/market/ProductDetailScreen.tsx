import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';

import ScreenContainer from '@/components/ScreenContainer';
import HeaderBar from '@/components/HeaderBar';
import GradientCard from '@/components/GradientCard';
import NeumorphCard from '@/components/NeumorphCard';
import GlassCard from '@/components/GlassCard';
import SectionHeader from '@/components/SectionHeader';
import InfoRow from '@/components/InfoRow';
import Button from '@/components/Button';
import Chip from '@/components/Chip';
import AnimatedPressable from '@/components/AnimatedPressable';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { useAppState } from '@/state/AppStateProvider';
import { PRODUCT_BY_ID, PRODUCTS } from '@/data';
import { hapticSuccess, hapticSelection } from '@/services/haptics';
import type { MarketStackParamList } from '@/navigation/types';

type Route = RouteProp<MarketStackParamList, 'ProductDetail'>;
type Nav = NativeStackNavigationProp<MarketStackParamList, 'ProductDetail'>;

export const ProductDetailScreen: React.FC = () => {
  const { params } = useRoute<Route>();
  const nav = useNavigation<Nav>();
  const { palette, spacing, typography } = useTheme();
  const { t, locale } = useI18n();
  const { cart, favorites, dispatch } = useAppState();
  const product = PRODUCT_BY_ID[params.productId];
  const [variant, setVariant] = useState(product?.variants?.[0] ?? '');

  const similar = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 6);
  }, [product]);

  if (!product) {
    return (
      <ScreenContainer>
        <HeaderBar title="Product" />
      </ScreenContainer>
    );
  }

  const isFav = favorites.some((f) => f.id === product.id && f.kind === 'product');
  const inCart = cart.find((c) => c.productId === product.id);

  return (
    <ScreenContainer padded={false}>
      <HeaderBar title={product.name} subtitle={product.brand} rightIcon="share-outline" />
      <View style={{ paddingHorizontal: spacing.lg }}>
        <GradientCard variant="harvest" contentStyle={{ padding: spacing.lg, alignItems: 'center' }}>
          <View style={{ width: 120, height: 120, borderRadius: 60, backgroundColor: product.color, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="pricetag" size={48} color="#FFFFFF" />
          </View>
          <Text style={[typography.h2, { color: '#FFFFFF', marginTop: 8 }]}>₹{product.price}</Text>
          <Text style={[typography.caption, { color: 'rgba(255,255,255,0.85)' }]}>
            MRP ₹{product.mrp} • -{product.discount}%
          </Text>
        </GradientCard>

        <SectionHeader title="Description" />
        <GlassCard>
          <Text style={[typography.body, { color: palette.text }]}>
            {locale === 'hi' ? product.descriptionHi : product.description}
          </Text>
        </GlassCard>

        <SectionHeader title="Variants" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {product.variants.map((v) => (
            <Chip key={v} label={v} active={variant === v} onPress={() => setVariant(v)} />
          ))}
        </View>

        <SectionHeader title="Product details" />
        <NeumorphCard>
          <InfoRow icon="cube" label={t.unit} value={product.unit} />
          <InfoRow icon="scale" label="Size" value={product.size} />
          <InfoRow icon="business" label="Brand" value={product.brand} />
          <InfoRow icon="person" label={t.seller} value={product.seller} />
          <InfoRow icon="star" label="Rating" value={`${product.rating} (${product.reviewCount})`} />
          <InfoRow icon="time" label={t.delivery} value={product.deliveryDays} />
        </NeumorphCard>

        <SectionHeader title="What's inside" />
        <NeumorphCard>
          {product.ingredients.map((i) => (
            <InfoRow key={i} icon="leaf" label="Ingredient" value={i} />
          ))}
        </NeumorphCard>

        <SectionHeader title="Why farmers love it" />
        <NeumorphCard>
          {product.benefits.map((b) => (
            <View key={b} style={{ flexDirection: 'row', marginVertical: 3 }}>
              <Ionicons name="checkmark-circle" size={16} color={palette.success} />
              <Text style={[typography.body, { color: palette.text, marginLeft: 6, flex: 1 }]}>{b}</Text>
            </View>
          ))}
        </NeumorphCard>

        <SectionHeader title="Customer reviews" subtitle={`${product.reviewCount} reviews`} />
        {product.reviews.map((r, idx) => (
          <NeumorphCard key={idx} style={{ marginBottom: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: palette.primaryMuted, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: palette.primary, fontWeight: '800' }}>{r.user[0]}</Text>
              </View>
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={[typography.subtitle, { color: palette.text }]}>
                  {r.user} <Text style={{ color: palette.textMuted }}>({r.location})</Text>
                </Text>
                <Text style={[typography.caption, { color: palette.textMuted }]}>{r.date} • ★ {r.rating}</Text>
              </View>
            </View>
            <Text style={[typography.body, { color: palette.text, marginTop: 6 }]}>{r.text}</Text>
          </NeumorphCard>
        ))}

        <SectionHeader title="Similar products" />
        {similar.map((s) => (
          <AnimatedPressable
            key={s.id}
            style={{ marginBottom: 8 }}
            onPress={() => {
              hapticSelection();
              nav.push('ProductDetail', { productId: s.id });
            }}
          >
            <NeumorphCard>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: s.color, marginRight: 8 }} />
                <View style={{ flex: 1 }}>
                  <Text style={[typography.subtitle, { color: palette.text }]}>{s.name}</Text>
                  <Text style={[typography.caption, { color: palette.textMuted }]}>{s.brand} • ₹{s.price}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={palette.textMuted} />
              </View>
            </NeumorphCard>
          </AnimatedPressable>
        ))}

        <View style={{ flexDirection: 'row', gap: 8, marginTop: 12, marginBottom: 28 }}>
          <Button
            title={inCart ? t.viewCart : t.addToCart}
            variant="gradient"
            onPress={() => {
              if (inCart) {
                nav.navigate('Cart');
                return;
              }
              dispatch({
                type: 'ADD_TO_CART',
                payload: {
                  productId: product.id,
                  productName: product.name,
                  quantity: 1,
                  price: product.price,
                  unit: product.unit,
                  color: product.color,
                },
              });
              hapticSuccess();
              Toast.show({ type: 'success', text1: 'Added to cart', text2: product.name });
            }}
          />
          <Button
            title={isFav ? '♥ Saved' : '♡ Save'}
            variant="outline"
            onPress={() =>
              dispatch({
                type: 'TOGGLE_FAVORITE',
                payload: {
                  id: product.id,
                  kind: 'product',
                  title: product.name,
                  subtitle: product.brand,
                  createdAt: Date.now(),
                },
              })
            }
          />
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default ProductDetailScreen;
