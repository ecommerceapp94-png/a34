import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Line, Path, Rect, Defs, LinearGradient as SvgLG, Stop } from 'react-native-svg';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

import ScreenContainer from '@/components/ScreenContainer';
import HeaderBar from '@/components/HeaderBar';
import GradientCard from '@/components/GradientCard';
import NeumorphCard from '@/components/NeumorphCard';
import SectionHeader from '@/components/SectionHeader';
import InfoRow from '@/components/InfoRow';
import Button from '@/components/Button';
import AnimatedPressable from '@/components/AnimatedPressable';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { CROP_BY_ID, MANDIS_BY_STATE, MANDI_BY_ID, STATE_BY_ID } from '@/data';
import { hapticMedium } from '@/services/haptics';
import type { MandiStackParamList } from '@/navigation/types';

type Route = RouteProp<MandiStackParamList, 'MandiMap'>;

export const MandiMapScreen: React.FC = () => {
  const { params } = useRoute<Route>();
  const nav = useNavigation();
  const { palette, spacing, typography } = useTheme();
  const { t } = useI18n();

  const mandi = MANDI_BY_ID[params.mandiId];
  const crop = CROP_BY_ID[params.cropId];
  const state = mandi ? STATE_BY_ID[mandi.stateId] : undefined;

  const nearby = useMemo(() => {
    if (!mandi) return [];
    const stateList = MANDIS_BY_STATE[mandi.stateId] ?? [];
    return stateList
      .filter((m) => m.id !== mandi.id)
      .sort((a, b) => a.distanceKm - b.distanceKm)
      .slice(0, 6);
  }, [mandi]);

  if (!mandi || !crop) {
    return (
      <ScreenContainer>
        <HeaderBar title="Map" />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false}>
      <HeaderBar title={t.mapMock} subtitle={`${mandi.name} • ${state?.name}`} />
      <View style={{ paddingHorizontal: spacing.lg }}>
        <GradientCard variant="monsoon" contentStyle={{ padding: 0 }}>
          <Svg width="100%" height={240} viewBox="0 0 400 240">
            <Defs>
              <SvgLG id="grass" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor="#3CB371" stopOpacity="0.9" />
                <Stop offset="1" stopColor="#1AA356" stopOpacity="0.9" />
              </SvgLG>
              <SvgLG id="road" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor="#F4D35E" />
                <Stop offset="1" stopColor="#F28C28" />
              </SvgLG>
            </Defs>
            <Rect x="0" y="0" width="400" height="240" fill="url(#grass)" />
            <Path d="M0,170 C80,140 120,200 200,150 C280,110 320,180 400,140" stroke="url(#road)" strokeWidth={8} fill="none" strokeLinecap="round" />
            <Line x1="40" y1="50" x2="380" y2="50" stroke="rgba(255,255,255,0.25)" strokeDasharray="4 6" />
            <Line x1="40" y1="100" x2="380" y2="100" stroke="rgba(255,255,255,0.25)" strokeDasharray="4 6" />
            <Circle cx="200" cy="150" r="14" fill="#FF6B6B" stroke="#FFFFFF" strokeWidth={3} />
            <Circle cx="80" cy="170" r="8" fill="rgba(255,255,255,0.9)" />
            <Circle cx="320" cy="110" r="8" fill="rgba(255,255,255,0.9)" />
            <Circle cx="280" cy="190" r="8" fill="rgba(255,255,255,0.9)" />
          </Svg>
          <View style={{ padding: spacing.lg }}>
            <Text style={[typography.overline, { color: 'rgba(255,255,255,0.8)' }]}>NAVIGATION MOCK</Text>
            <Text style={[typography.h3, { color: '#FFFFFF', marginTop: 4 }]}>{mandi.name}</Text>
            <Text style={[typography.body, { color: 'rgba(255,255,255,0.85)', marginTop: 4 }]}>
              {mandi.distanceKm} km away • Approx. {Math.ceil(mandi.distanceKm * 1.6)} mins via NH + local road
            </Text>
            <View style={{ flexDirection: 'row', marginTop: spacing.md }}>
              <Button
                title={t.getDirections}
                variant="secondary"
                onPress={() => {
                  hapticMedium();
                  Toast.show({ type: 'info', text1: 'Opening mock maps…', position: 'bottom' });
                }}
              />
            </View>
          </View>
        </GradientCard>

        <SectionHeader title="Mandi coordinates" />
        <NeumorphCard>
          <InfoRow icon="navigate" label="Latitude" value={`${mandi.latitude}° N`} />
          <InfoRow icon="navigate" label="Longitude" value={`${mandi.longitude}° E`} />
          <InfoRow icon="time" label="Open hours" value={mandi.openHours} />
          <InfoRow icon="call" label="Phone" value={mandi.phone} />
          <InfoRow icon="business" label="Type" value={mandi.type} />
        </NeumorphCard>

        <SectionHeader title="Nearby mandis" subtitle={`Other mandis in ${state?.name}`} />
        {nearby.map((m) => (
          <AnimatedPressable
            key={m.id}
            onPress={() => nav.navigate('MandiDetail' as never, { cropId: params.cropId, mandiId: m.id } as never)}
            style={{ marginBottom: 8 }}
          >
            <NeumorphCard>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ flex: 1 }}>
                  <Text style={[typography.subtitle, { color: palette.text }]}>{m.name}</Text>
                  <Text style={[typography.caption, { color: palette.textMuted }]}>
                    {m.district} • {m.distanceKm} km • ★ {m.rating}
                  </Text>
                </View>
                <Text style={[typography.caption, { color: palette.primary }]}>Directions →</Text>
              </View>
            </NeumorphCard>
          </AnimatedPressable>
        ))}
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default MandiMapScreen;
