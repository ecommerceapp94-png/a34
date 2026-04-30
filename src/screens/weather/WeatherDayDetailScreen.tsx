import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import ScreenContainer from '@/components/ScreenContainer';
import HeaderBar from '@/components/HeaderBar';
import GradientCard from '@/components/GradientCard';
import NeumorphCard from '@/components/NeumorphCard';
import GlassCard from '@/components/GlassCard';
import SectionHeader from '@/components/SectionHeader';
import MiniChart from '@/components/MiniChart';
import BarChart from '@/components/BarChart';
import InfoRow from '@/components/InfoRow';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { HOURLY_MAP, WEATHER_BY_ID } from '@/data';
import type { WeatherStackParamList } from '@/navigation/types';

type Route = RouteProp<WeatherStackParamList, 'WeatherDayDetail'>;

export const WeatherDayDetailScreen: React.FC = () => {
  const { params } = useRoute<Route>();
  const { palette, spacing, typography } = useTheme();
  const { t, locale } = useI18n();
  const summary = WEATHER_BY_ID[params.date];
  const hourly = HOURLY_MAP[params.date] ?? [];

  const tempSeries = useMemo(() => hourly.map((h) => h.temp), [hourly]);
  const rainSeries = useMemo(
    () =>
      hourly
        .filter((_, i) => i % 2 === 0)
        .map((h) => ({ label: h.hour.slice(0, 2), value: h.rainChance })),
    [hourly],
  );

  if (!summary) {
    return (
      <ScreenContainer>
        <HeaderBar title="Day" />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false}>
      <HeaderBar title={summary.location} subtitle={summary.date} />
      <View style={{ paddingHorizontal: spacing.lg }}>
        <GradientCard variant="monsoon" contentStyle={{ padding: spacing.lg }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>{t.weatherToday}</Text>
          <Text style={[typography.display, { color: '#FFFFFF', marginTop: 4 }]}>
            {summary.tempAvg}°C
          </Text>
          <Text style={[typography.h3, { color: 'rgba(255,255,255,0.9)' }]}>
            {locale === 'hi' ? summary.conditionHi : summary.condition}
          </Text>
          <View style={{ marginTop: spacing.md, backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 12, padding: 8 }}>
            <MiniChart data={tempSeries} stroke="#FFFFFF" fill="#FFFFFF" height={120} width={300} showDots />
          </View>
        </GradientCard>

        <SectionHeader title={t.hourlyForecast} subtitle="24-hour breakdown" />
        <NeumorphCard contentStyle={{ padding: 0 }}>
          {hourly.map((h, idx) => (
            <View
              key={`${h.hour}-${idx}`}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: spacing.md,
                borderTopWidth: idx === 0 ? 0 : StyleSheet.hairlineWidth,
                borderColor: palette.borderMuted,
              }}
            >
              <Text style={[typography.subtitle, { color: palette.text, width: 60 }]}>{h.hour}</Text>
              <Ionicons name={h.icon as any} size={20} color={palette.primary} />
              <Text style={[typography.caption, { color: palette.textMuted, marginLeft: 8, flex: 1 }]}>
                {h.condition} • Rain {h.rainChance}% • Wind {h.windKmph} km/h
              </Text>
              <Text style={[typography.h4, { color: palette.text }]}>{h.temp}°</Text>
            </View>
          ))}
        </NeumorphCard>

        <SectionHeader title="Rain probability" subtitle="Every 2 hours" />
        <NeumorphCard>
          <BarChart data={rainSeries} height={160} width={320} />
        </NeumorphCard>

        <SectionHeader title="Advisory" />
        <GlassCard>
          <Text style={[typography.body, { color: palette.text }]}>
            Sunrise {summary.sunrise} • Sunset {summary.sunset}. UV {summary.uvIndex}. Wind {summary.windKmph} km/h from {summary.windDir}.
            If UV is above 8 and humidity below 45%, consider irrigating early morning to reduce evapo-transpiration losses.
          </Text>
        </GlassCard>

        <SectionHeader title="Quick facts" />
        <NeumorphCard>
          <InfoRow icon="thermometer" label="Min / Max" value={`${summary.tempMin}° / ${summary.tempMax}°`} />
          <InfoRow icon="water" label="Humidity" value={`${summary.humidity}%`} />
          <InfoRow icon="rainy" label="Rain" value={`${summary.rainMm} mm`} />
          <InfoRow icon="navigate" label="Wind" value={`${summary.windKmph} km/h ${summary.windDir}`} />
          <InfoRow icon="sunny" label="UV index" value={`${summary.uvIndex}`} />
        </NeumorphCard>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default WeatherDayDetailScreen;
