import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import ScreenContainer from '@/components/ScreenContainer';
import HeaderBar from '@/components/HeaderBar';
import GradientCard from '@/components/GradientCard';
import NeumorphCard from '@/components/NeumorphCard';
import GlassCard from '@/components/GlassCard';
import SectionHeader from '@/components/SectionHeader';
import InfoRow from '@/components/InfoRow';
import Button from '@/components/Button';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { useAppState, OrderRecord } from '@/state/AppStateProvider';
import type { MarketStackParamList } from '@/navigation/types';

type Route = RouteProp<MarketStackParamList, 'OrderTracking'>;

const FLOW: OrderRecord['status'][] = ['placed', 'packed', 'shipped', 'out_for_delivery', 'delivered'];

export const OrderTrackingScreen: React.FC = () => {
  const { params } = useRoute<Route>();
  const nav = useNavigation();
  const { palette, spacing, typography } = useTheme();
  const { t } = useI18n();
  const { orders, dispatch } = useAppState();
  const order = orders.find((o) => o.id === params.orderId);

  useEffect(() => {
    if (!order) return;
    const timers: NodeJS.Timeout[] = [];
    const start = FLOW.indexOf(order.status);
    FLOW.slice(start + 1).forEach((status, idx) => {
      timers.push(
        setTimeout(
          () => dispatch({ type: 'SET_ORDER_STATUS', payload: { id: order.id, status } }),
          (idx + 1) * 3000,
        ),
      );
    });
    return () => timers.forEach(clearTimeout);
  }, [order?.id]);

  if (!order) {
    return (
      <ScreenContainer>
        <HeaderBar title="Order" />
      </ScreenContainer>
    );
  }

  const currentIndex = FLOW.indexOf(order.status);

  return (
    <ScreenContainer padded={false}>
      <HeaderBar title={`Order #${order.id.slice(-6)}`} subtitle={order.status.replace('_', ' ')} />
      <View style={{ paddingHorizontal: spacing.lg }}>
        <GradientCard variant="harvest" contentStyle={{ padding: spacing.lg }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>ORDER TRACKING</Text>
          <Text style={[typography.h2, { color: '#FFFFFF', marginTop: 4 }]}>
            {order.status.replace('_', ' ').replace(/\b\w/g, (m) => m.toUpperCase())}
          </Text>
          <Text style={[typography.body, { color: 'rgba(255,255,255,0.9)', marginTop: 6 }]}>
            Placed on {new Date(order.createdAt).toLocaleString()}
          </Text>
          <Text style={[typography.caption, { color: 'rgba(255,255,255,0.85)', marginTop: 6 }]}>
            Ships to {order.address} • Payment {order.paymentMethod.toUpperCase()}
          </Text>
        </GradientCard>

        <SectionHeader title="Progress" subtitle="Updates live every 3s (mock)" />
        <NeumorphCard contentStyle={{ padding: 0 }}>
          {FLOW.map((st, idx) => {
            const reached = idx <= currentIndex;
            return (
              <View
                key={st}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  padding: spacing.md,
                  borderBottomWidth: idx === FLOW.length - 1 ? 0 : StyleSheet.hairlineWidth,
                  borderColor: palette.borderMuted,
                }}
              >
                <Ionicons
                  name={reached ? 'checkmark-circle' : 'ellipse-outline'}
                  size={22}
                  color={reached ? palette.success : palette.textMuted}
                />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={[typography.subtitle, { color: reached ? palette.text : palette.textMuted }]}>
                    {st.replace('_', ' ').replace(/\b\w/g, (m) => m.toUpperCase())}
                  </Text>
                  <Text style={[typography.caption, { color: palette.textMuted }]}>
                    {reached ? (idx === currentIndex ? 'In progress' : 'Completed') : 'Pending'}
                  </Text>
                </View>
              </View>
            );
          })}
        </NeumorphCard>

        <SectionHeader title="Items in this order" />
        {order.items.map((i) => (
          <NeumorphCard key={i.productId} style={{ marginBottom: 8 }}>
            <View style={{ flexDirection: 'row' }}>
              <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: i.color }} />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={[typography.subtitle, { color: palette.text }]}>{i.productName}</Text>
                <Text style={[typography.caption, { color: palette.textMuted }]}>
                  Qty {i.quantity} × ₹{i.price}
                </Text>
              </View>
              <Text style={[typography.h4, { color: palette.text }]}>₹{i.price * i.quantity}</Text>
            </View>
          </NeumorphCard>
        ))}

        <SectionHeader title="Summary" />
        <NeumorphCard>
          <InfoRow icon="cart" label="Items" value={`${order.items.length}`} />
          <InfoRow icon="cash" label="Total" value={`₹${order.total.toLocaleString()}`} tone="success" />
          <InfoRow icon="card" label="Payment" value={order.paymentMethod.toUpperCase()} />
          <InfoRow icon="location" label="Address" value={order.address} />
        </NeumorphCard>

        <GlassCard style={{ marginTop: 10 }}>
          <Text style={[typography.caption, { color: palette.text }]}>
            Need help? Contact our support team between 9 AM – 8 PM, all 7 days.
          </Text>
        </GlassCard>

        <Button
          title="Back to market"
          variant="outline"
          style={{ marginTop: 16, marginBottom: 28 }}
          onPress={() => nav.navigate('MarketHome' as never)}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default OrderTrackingScreen;
