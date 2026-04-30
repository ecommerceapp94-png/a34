import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

import ScreenContainer from '@/components/ScreenContainer';
import GradientCard from '@/components/GradientCard';
import GlassCard from '@/components/GlassCard';
import NeumorphCard from '@/components/NeumorphCard';
import SectionHeader from '@/components/SectionHeader';
import Chip from '@/components/Chip';
import StatTile from '@/components/StatTile';
import Skeleton from '@/components/Skeleton';
import AnimatedPressable from '@/components/AnimatedPressable';
import Button from '@/components/Button';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { WEATHER_7DAY, WeatherSummary } from '@/data';
import { hapticLight, hapticSelection } from '@/services/haptics';
import { mockFetch } from '@/services/mockApi';
import type { WeatherStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<WeatherStackParamList, 'WeatherHome'>;

const LOCATION_OPTIONS = [
  'lucknow', 'delhi', 'bhopal', 'nagpur', 'pune', 'bengaluru', 'chennai', 'hyderabad', 'kolkata', 'ahmedabad',
];

export const WeatherHomeScreen: React.FC = () => {
  const { palette, spacing, typography } = useTheme();
  const { t, locale } = useI18n();
  const navigation = useNavigation<Nav>();
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeLoc, setActiveLoc] = useState('lucknow');
  const [forecast, setForecast] = useState<WeatherSummary[]>([]);

  const load = useCallback(async () => {
    setLoading(true);
    const data = await mockFetch<WeatherSummary[]>(() => {
      return WEATHER_7DAY.filter((w) => w.locationId.startsWith(`${activeLoc}-`)).sort((a, b) => a.date.localeCompare(b.date));
    }, 400);
    setForecast(data);
    setLoading(false);
  }, [activeLoc]);

  useEffect(() => {
    load();
  }, [load]);

  const today = forecast[0];
  const week = forecast;

  const handleRefresh = async () => {
    setRefreshing(true);
    hapticLight();
    await load();
    setRefreshing(false);
  };

  const openDay = (date: string, locationId: string) => {
    hapticSelection();
    navigation.navigate('WeatherDayDetail', { date: locationId });
  };

  return (
    <ScreenContainer refreshing={refreshing} onRefresh={handleRefresh}>
      <Animated.View entering={FadeInDown.duration(450)}>
        <GradientCard variant="monsoon" contentStyle={{ padding: spacing.xl }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>KISANX • WEATHER</Text>
          <Text style={[typography.display, { color: '#FFFFFF', marginTop: 4 }]}>
            {today ? `${today.tempAvg}°C` : '—'}
          </Text>
          <Text style={[typography.h3, { color: 'rgba(255,255,255,0.9)' }]}>
            {today ? (locale === 'hi' ? today.conditionHi : today.condition) : t.loading}
          </Text>
          <Text style={[typography.caption, { color: 'rgba(255,255,255,0.8)', marginTop: 6 }]}>
            {today ? `${today.tempMin}° / ${today.tempMax}° • Humidity ${today.humidity}% • Wind ${today.windKmph} km/h ${today.windDir}` : ''}
          </Text>
          <View style={{ flexDirection: 'row', marginTop: spacing.md, flexWrap: 'wrap', gap: 6 }}>
            {(today?.alerts ?? []).filter((a) => a !== 'None').map((a, i) => (
              <View
                key={`${a}-${i}`}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: 'rgba(255,255,255,0.18)',
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 999,
                }}
              >
                <Ionicons name="warning" size={12} color="#FFFFFF" />
                <Text style={{ color: '#FFFFFF', marginLeft: 4, fontWeight: '700', fontSize: 12 }}>{a}</Text>
              </View>
            ))}
          </View>
        </GradientCard>
      </Animated.View>

      <SectionHeader title="Pick your location" />
      <FlatList
        data={LOCATION_OPTIONS}
        keyExtractor={(item) => item}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <Chip
            label={item.replace('_', ' ').toUpperCase()}
            active={activeLoc === item}
            onPress={() => setActiveLoc(item)}
            style={{ marginHorizontal: 4 }}
          />
        )}
      />

      <SectionHeader title="7-day forecast" subtitle="Tap a day for hourly breakdown" actionLabel={t.seeAll} />
      {loading ? (
        <View>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <View key={i} style={{ padding: 14, marginBottom: 8, borderRadius: 14, backgroundColor: palette.surface }}>
              <Skeleton width="60%" />
              <Skeleton width="40%" style={{ marginTop: 6 }} />
            </View>
          ))}
        </View>
      ) : (
        week.map((d, idx) => (
          <Animated.View key={d.locationId} entering={FadeInDown.delay(idx * 20)}>
            <AnimatedPressable
              style={{ marginBottom: 8 }}
              onPress={() => openDay(d.date, d.locationId)}
            >
              <NeumorphCard>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ width: 60 }}>
                    <Text style={[typography.overline, { color: palette.textMuted }]}>DAY</Text>
                    <Text style={[typography.h4, { color: palette.text }]}>{idx === 0 ? 'Today' : `D+${idx}`}</Text>
                  </View>
                  <Ionicons name={d.icon as any} size={26} color={palette.primary} />
                  <View style={{ marginLeft: 12, flex: 1 }}>
                    <Text style={[typography.subtitle, { color: palette.text }]}>
                      {locale === 'hi' ? d.conditionHi : d.condition}
                    </Text>
                    <Text style={[typography.caption, { color: palette.textMuted }]}>
                      Rain {d.rainMm} mm • Wind {d.windKmph} km/h
                    </Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={[typography.h3, { color: palette.text }]}>{d.tempMax}°</Text>
                    <Text style={[typography.caption, { color: palette.textMuted }]}>{d.tempMin}° min</Text>
                  </View>
                </View>
              </NeumorphCard>
            </AnimatedPressable>
          </Animated.View>
        ))
      )}

      <SectionHeader title="Farm intel" subtitle="Critical signals from local weather" />
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <StatTile label="UV Index" value={`${today?.uvIndex ?? 0}`} caption="Wear cotton, avoid peak sun" variant="sunrise" />
        <StatTile label="Rainfall" value={`${today?.rainMm ?? 0}mm`} caption="Today's accumulation" variant="monsoon" />
      </View>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
        <StatTile label="Humidity" value={`${today?.humidity ?? 0}%`} caption="Watch fungal risk" variant="B" />
        <StatTile label="Wind" value={`${today?.windKmph ?? 0}km/h`} caption={`Dir ${today?.windDir}`} variant="D" />
      </View>

      <SectionHeader title="Jump to crop advice" />
      <GlassCard>
        <Text style={[typography.body, { color: palette.text }]}>
          Advisories for Rabi, Kharif, and horticulture crops — pick your crop and get week-by-week calendar.
        </Text>
        <Button
          title="Open crop advisory list"
          variant="gradient"
          style={{ marginTop: 12 }}
          onPress={() => navigation.navigate('CropAdvisoryList')}
        />
      </GlassCard>

      <SectionHeader title="AI pest diagnosis" />
      <GlassCard style={{ marginBottom: 24 }}>
        <Text style={[typography.body, { color: palette.text }]}>
          Upload a photo of affected leaves — our mock model suggests likely pests and IPM treatments.
        </Text>
        <Button
          title="Diagnose a pest"
          variant="outline"
          style={{ marginTop: 12 }}
          onPress={() => navigation.navigate('PestDiagnosis', { cropId: 'wheat' })}
        />
      </GlassCard>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default WeatherHomeScreen;
