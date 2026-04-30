import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import ScreenContainer from '@/components/ScreenContainer';
import HeaderBar from '@/components/HeaderBar';
import NeumorphCard from '@/components/NeumorphCard';
import GlassCard from '@/components/GlassCard';
import SectionHeader from '@/components/SectionHeader';
import Button from '@/components/Button';
import EmptyState from '@/components/EmptyState';
import AnimatedPressable from '@/components/AnimatedPressable';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { useAppState } from '@/state/AppStateProvider';
import type { MarketStackParamList } from '@/navigation/types';
import { hapticSelection } from '@/services/haptics';

type Nav = NativeStackNavigationProp<MarketStackParamList, 'Cart'>;

export const CartScreen: React.FC = () => {
  const nav = useNavigation<Nav>();
  const { palette, spacing, typography } = useTheme();
  const { t } = useI18n();
  const { cart, dispatch } = useAppState();

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const delivery = subtotal > 999 || subtotal === 0 ? 0 : 49;
  const total = subtotal + delivery;

  if (cart.length === 0) {
    return (
      <ScreenContainer>
        <HeaderBar title={t.cart} />
        <EmptyState
          icon="cart-outline"
          title="Your cart is empty"
          subtitle="Browse products and add your favourites."
          ctaLabel="Start shopping"
          onPress={() => nav.navigate('MarketHome')}
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false}>
      <HeaderBar title={t.cart} subtitle={`${cart.length} items`} />
      <View style={{ paddingHorizontal: spacing.lg }}>
        {cart.map((c) => (
          <NeumorphCard key={c.productId} style={{ marginBottom: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 50, height: 50, borderRadius: 10, backgroundColor: c.color }} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={[typography.subtitle, { color: palette.text }]}>{c.productName}</Text>
                <Text style={[typography.caption, { color: palette.textMuted }]}>
                  ₹{c.price} × {c.quantity} {c.unit}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <AnimatedPressable
                  onPress={() => {
                    dispatch({ type: 'UPDATE_CART_QTY', payload: { productId: c.productId, delta: -1 } });
                    hapticSelection();
                  }}
                >
                  <View
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 14,
                      backgroundColor: palette.surfaceAlt,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name="remove" size={16} color={palette.text} />
                  </View>
                </AnimatedPressable>
                <Text style={{ marginHorizontal: 10, color: palette.text, fontWeight: '700' }}>{c.quantity}</Text>
                <AnimatedPressable
                  onPress={() => {
                    dispatch({ type: 'UPDATE_CART_QTY', payload: { productId: c.productId, delta: 1 } });
                    hapticSelection();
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
                    <Ionicons name="add" size={16} color="#FFFFFF" />
                  </View>
                </AnimatedPressable>
              </View>
            </View>
            <View style={{ flexDirection: 'row', marginTop: 8 }}>
              <AnimatedPressable
                onPress={() => dispatch({ type: 'REMOVE_FROM_CART', payload: c.productId })}
              >
                <Text style={[typography.caption, { color: palette.danger }]}>Remove</Text>
              </AnimatedPressable>
              <View style={{ flex: 1 }} />
              <AnimatedPressable onPress={() => nav.navigate('ProductDetail', { productId: c.productId })}>
                <Text style={[typography.caption, { color: palette.primary }]}>View →</Text>
              </AnimatedPressable>
            </View>
          </NeumorphCard>
        ))}

        <SectionHeader title="Bill summary" />
        <NeumorphCard>
          <View style={styles.billRow}>
            <Text style={[typography.body, { color: palette.textMuted }]}>Subtotal</Text>
            <Text style={[typography.subtitle, { color: palette.text }]}>₹{subtotal.toLocaleString()}</Text>
          </View>
          <View style={styles.billRow}>
            <Text style={[typography.body, { color: palette.textMuted }]}>Delivery</Text>
            <Text style={[typography.subtitle, { color: palette.text }]}>
              {delivery === 0 ? 'Free' : `₹${delivery}`}
            </Text>
          </View>
          <View style={[styles.billRow, { marginTop: 6 }]}>
            <Text style={[typography.h4, { color: palette.text }]}>Total</Text>
            <Text style={[typography.h3, { color: palette.text }]}>₹{total.toLocaleString()}</Text>
          </View>
        </NeumorphCard>

        <GlassCard style={{ marginTop: 10 }}>
          <Text style={[typography.caption, { color: palette.text }]}>
            Add ₹{Math.max(0, 999 - subtotal).toLocaleString()} more for FREE delivery. Products are shipped next morning via ShadowX logistics.
          </Text>
        </GlassCard>

        <Button
          title={`${t.checkout} • ₹${total.toLocaleString()}`}
          variant="gradient"
          block
          style={{ marginTop: 16, marginBottom: 24 }}
          onPress={() => nav.navigate('Checkout')}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  billRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 4 },
});

export default CartScreen;
