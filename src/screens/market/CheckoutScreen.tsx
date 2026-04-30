import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';

import ScreenContainer from '@/components/ScreenContainer';
import HeaderBar from '@/components/HeaderBar';
import NeumorphCard from '@/components/NeumorphCard';
import GradientCard from '@/components/GradientCard';
import GlassCard from '@/components/GlassCard';
import SectionHeader from '@/components/SectionHeader';
import Button from '@/components/Button';
import Chip from '@/components/Chip';
import InfoRow from '@/components/InfoRow';
import AnimatedPressable from '@/components/AnimatedPressable';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { useAppState } from '@/state/AppStateProvider';
import { hapticSuccess } from '@/services/haptics';
import { mockFetch } from '@/services/mockApi';
import type { MarketStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<MarketStackParamList, 'Checkout'>;

export const CheckoutScreen: React.FC = () => {
  const nav = useNavigation<Nav>();
  const { palette, spacing, typography, radius } = useTheme();
  const { t } = useI18n();
  const { cart, dispatch } = useAppState();
  const [payment, setPayment] = useState<'upi' | 'cod' | 'card' | 'wallet'>('upi');
  const [submitting, setSubmitting] = useState(false);
  const [address, setAddress] = useState({
    name: 'Ramesh Kumar',
    phone: '+91 9000000000',
    line1: 'Rampur, Varanasi',
    pincode: '221005',
    landmark: 'Near primary school',
  });

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const delivery = subtotal > 999 ? 0 : 49;
  const total = subtotal + delivery;

  const onPlace = async () => {
    setSubmitting(true);
    const orderId = `order-${Date.now()}`;
    await mockFetch(() => true, 900);
    dispatch({
      type: 'PLACE_ORDER',
      payload: {
        id: orderId,
        items: cart,
        total,
        paymentMethod: payment,
        status: 'placed',
        createdAt: Date.now(),
        address: `${address.line1}, ${address.pincode}`,
      },
    });
    hapticSuccess();
    Toast.show({ type: 'success', text1: t.orderPlaced, text2: `#${orderId.slice(-6)}` });
    nav.navigate('OrderTracking', { orderId });
    setSubmitting(false);
  };

  if (cart.length === 0) {
    return (
      <ScreenContainer>
        <HeaderBar title={t.checkout} />
        <Text style={{ color: palette.textMuted, padding: 16 }}>Your cart is empty.</Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false}>
      <HeaderBar title={t.checkout} subtitle={`Total ₹${total.toLocaleString()}`} />
      <View style={{ paddingHorizontal: spacing.lg }}>
        <GradientCard variant="hero" contentStyle={{ padding: spacing.lg }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>{t.payment}</Text>
          <Text style={[typography.h2, { color: '#FFFFFF', marginTop: 4 }]}>Secure, instant</Text>
          <Text style={[typography.caption, { color: 'rgba(255,255,255,0.85)', marginTop: 4 }]}>
            UPI, card, wallet, or cash on delivery — choose what's convenient.
          </Text>
        </GradientCard>

        <SectionHeader title={t.address} />
        <NeumorphCard>
          {(
            [
              ['name', 'Name'],
              ['phone', 'Phone'],
              ['line1', 'Address'],
              ['pincode', 'Pin code'],
              ['landmark', 'Landmark'],
            ] as [keyof typeof address, string][]
          ).map(([key, label]) => (
            <View key={key} style={{ marginBottom: 8 }}>
              <Text style={[typography.caption, { color: palette.textMuted, marginBottom: 4 }]}>{label}</Text>
              <View
                style={{
                  backgroundColor: palette.surfaceAlt,
                  borderRadius: radius.lg,
                  paddingHorizontal: spacing.sm,
                }}
              >
                <TextInput
                  value={address[key]}
                  onChangeText={(v) => setAddress({ ...address, [key]: v })}
                  style={{ padding: 10, color: palette.text }}
                  placeholderTextColor={palette.textSubtle}
                />
              </View>
            </View>
          ))}
        </NeumorphCard>

        <SectionHeader title="Payment method" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {(
            [
              ['upi', 'UPI'],
              ['cod', 'COD'],
              ['card', 'Card'],
              ['wallet', 'Wallet'],
            ] as ['upi' | 'cod' | 'card' | 'wallet', string][]
          ).map(([k, l]) => (
            <Chip key={k} label={l} active={payment === k} onPress={() => setPayment(k)} />
          ))}
        </View>

        <SectionHeader title="Order items" />
        <NeumorphCard>
          {cart.map((c) => (
            <View key={c.productId} style={{ flexDirection: 'row', paddingVertical: 6 }}>
              <View style={{ width: 8, height: 8, backgroundColor: c.color, borderRadius: 4, marginTop: 6, marginRight: 8 }} />
              <Text style={[typography.body, { color: palette.text, flex: 1 }]}>
                {c.productName} × {c.quantity}
              </Text>
              <Text style={[typography.body, { color: palette.text }]}>₹{c.price * c.quantity}</Text>
            </View>
          ))}
        </NeumorphCard>

        <SectionHeader title="Bill" />
        <NeumorphCard>
          <InfoRow icon="cash" label="Subtotal" value={`₹${subtotal.toLocaleString()}`} />
          <InfoRow icon="bus" label="Delivery" value={delivery === 0 ? 'Free' : `₹${delivery}`} />
          <InfoRow icon="wallet" label="Total" value={`₹${total.toLocaleString()}`} tone="success" />
        </NeumorphCard>

        <GlassCard style={{ marginTop: 10 }}>
          <Text style={[typography.caption, { color: palette.text }]}>
            Expected delivery in 2-4 days. Free replacement for any damage within 48 hours of delivery.
          </Text>
        </GlassCard>

        <Button
          title={submitting ? 'Placing order…' : t.placeOrder}
          variant="gradient"
          block
          loading={submitting}
          style={{ marginTop: 16, marginBottom: 28 }}
          onPress={onPlace}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default CheckoutScreen;
