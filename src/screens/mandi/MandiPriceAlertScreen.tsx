import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

import ScreenContainer from '@/components/ScreenContainer';
import HeaderBar from '@/components/HeaderBar';
import GradientCard from '@/components/GradientCard';
import NeumorphCard from '@/components/NeumorphCard';
import SectionHeader from '@/components/SectionHeader';
import Chip from '@/components/Chip';
import Button from '@/components/Button';
import InfoRow from '@/components/InfoRow';
import AnimatedPressable from '@/components/AnimatedPressable';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { useAppState } from '@/state/AppStateProvider';
import { CROP_BY_ID, MANDI_BY_ID, priceFor } from '@/data';
import { hapticSuccess, hapticSelection } from '@/services/haptics';
import type { MandiStackParamList } from '@/navigation/types';

type Route = RouteProp<MandiStackParamList, 'MandiPriceAlert'>;

const QUICK_DELTAS = [5, 10, 15, 20, 25, 30];

export const MandiPriceAlertScreen: React.FC = () => {
  const { params } = useRoute<Route>();
  const nav = useNavigation();
  const { palette, spacing, typography } = useTheme();
  const { t } = useI18n();
  const { priceAlerts, dispatch } = useAppState();

  const crop = CROP_BY_ID[params.cropId];
  const mandi = MANDI_BY_ID[params.mandiId];
  const price = priceFor(params.mandiId, params.cropId);

  const [direction, setDirection] = useState<'above' | 'below'>('above');
  const [target, setTarget] = useState<string>(`${price?.price ?? 2000}`);
  const [channel, setChannel] = useState<'sms' | 'push' | 'whatsapp'>('sms');

  const alertsForCombo = useMemo(
    () => priceAlerts.filter((a) => a.cropId === params.cropId && a.mandiId === params.mandiId),
    [priceAlerts, params.cropId, params.mandiId],
  );

  const onCreate = () => {
    const num = parseInt(target.replace(/[^0-9]/g, ''), 10);
    if (Number.isNaN(num)) {
      Toast.show({ type: 'error', text1: 'Enter a valid target price' });
      return;
    }
    dispatch({
      type: 'ADD_ALERT',
      payload: {
        id: `alert-${Date.now()}`,
        cropId: params.cropId,
        cropName: crop?.name ?? 'Crop',
        mandiId: params.mandiId,
        mandiName: mandi?.name ?? 'Mandi',
        target: num,
        direction,
        createdAt: Date.now(),
      },
    });
    hapticSuccess();
    Toast.show({ type: 'success', text1: t.alertCreated, text2: `${crop?.name} @ ${mandi?.name}`, position: 'bottom' });
    nav.goBack();
  };

  const bumpTarget = (pct: number) => {
    if (!price) return;
    const newPrice = Math.round(price.price * (1 + (direction === 'above' ? pct : -pct) / 100));
    setTarget(`${newPrice}`);
    hapticSelection();
  };

  return (
    <ScreenContainer padded={false}>
      <HeaderBar title={t.priceAlert} subtitle={`${crop?.name} @ ${mandi?.name}`} />
      <View style={{ paddingHorizontal: spacing.lg }}>
        <GradientCard variant="C" contentStyle={{ padding: spacing.lg }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>Current price</Text>
          <Text style={[typography.display, { color: '#FFFFFF', marginTop: 4 }]}>
            ₹{price?.price.toLocaleString() ?? '—'} <Text style={[typography.subtitle, { color: 'rgba(255,255,255,0.9)' }]}>/q</Text>
          </Text>
          <Text style={[typography.caption, { color: 'rgba(255,255,255,0.88)', marginTop: 6 }]}>
            You will be notified once the price crosses your target.
          </Text>
        </GradientCard>

        <SectionHeader title="Direction" subtitle="Above or below the target" />
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Chip label="↗ Above target" active={direction === 'above'} onPress={() => setDirection('above')} />
          <Chip label="↘ Below target" active={direction === 'below'} onPress={() => setDirection('below')} tone="danger" />
        </View>

        <SectionHeader title={t.targetPrice} subtitle="Custom price in ₹ per quintal" />
        <NeumorphCard>
          <TextInput
            value={target}
            onChangeText={setTarget}
            keyboardType="numeric"
            style={{
              fontSize: 32,
              fontWeight: '800',
              color: palette.text,
              padding: 8,
            }}
            placeholder="Target ₹"
            placeholderTextColor={palette.textSubtle}
          />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
            {QUICK_DELTAS.map((d) => (
              <Chip key={d} label={`${direction === 'above' ? '+' : '-'}${d}%`} onPress={() => bumpTarget(d / 100)} />
            ))}
          </View>
        </NeumorphCard>

        <SectionHeader title="Delivery channel" subtitle="How we should notify you" />
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {(
            [
              ['sms', 'SMS'],
              ['push', 'Push'],
              ['whatsapp', 'WhatsApp'],
            ] as ['sms' | 'push' | 'whatsapp', string][]
          ).map(([k, l]) => (
            <Chip key={k} label={l} active={channel === k} onPress={() => setChannel(k)} tone="secondary" />
          ))}
        </View>

        <SectionHeader title="Summary" />
        <NeumorphCard>
          <InfoRow icon="pricetag" label="Crop" value={crop?.name ?? '—'} />
          <InfoRow icon="business" label="Mandi" value={mandi?.name ?? '—'} />
          <InfoRow icon="alert-circle" label="Trigger" value={`${direction === 'above' ? '≥' : '≤'} ₹${target}`} />
          <InfoRow icon="send" label="Channel" value={channel.toUpperCase()} />
        </NeumorphCard>

        <Button title="Create alert" variant="gradient" block onPress={onCreate} style={{ marginTop: spacing.lg }} />

        <SectionHeader title="Your existing alerts" subtitle={`${alertsForCombo.length} active for this pair`} />
        {alertsForCombo.length === 0 ? (
          <Text style={[typography.caption, { color: palette.textMuted }]}>No alerts yet — create one above.</Text>
        ) : (
          alertsForCombo.map((a) => (
            <NeumorphCard key={a.id} style={{ marginBottom: 8 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ flex: 1 }}>
                  <Text style={[typography.subtitle, { color: palette.text }]}>
                    {a.direction === 'above' ? '≥' : '≤'} ₹{a.target.toLocaleString()}
                  </Text>
                  <Text style={[typography.caption, { color: palette.textMuted }]}>
                    {new Date(a.createdAt).toLocaleDateString()}
                  </Text>
                </View>
                <AnimatedPressable onPress={() => dispatch({ type: 'REMOVE_ALERT', payload: a.id })}>
                  <Text style={[typography.subtitle, { color: palette.danger }]}>Remove</Text>
                </AnimatedPressable>
              </View>
            </NeumorphCard>
          ))
        )}
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default MandiPriceAlertScreen;
