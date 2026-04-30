import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import ScreenContainer from '@/components/ScreenContainer';
import HeaderBar from '@/components/HeaderBar';
import NeumorphCard from '@/components/NeumorphCard';
import SectionHeader from '@/components/SectionHeader';
import Chip from '@/components/Chip';
import AnimatedPressable from '@/components/AnimatedPressable';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { CROPS, CROP_ADVISORIES, ADVISORY_BY_CROP } from '@/data';
import { hapticSelection } from '@/services/haptics';
import type { WeatherStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<WeatherStackParamList, 'CropAdvisoryList'>;

const SEASONS = ['All', 'Rabi', 'Kharif', 'Annual', 'Summer', 'Autumn', 'Winter', 'Year-round'];

export const CropAdvisoryListScreen: React.FC = () => {
  const { palette, spacing, typography } = useTheme();
  const { t, locale } = useI18n();
  const nav = useNavigation<Nav>();
  const [season, setSeason] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return CROPS.filter(
      (c) =>
        (season === 'All' || c.season === season) &&
        (!q || c.name.toLowerCase().includes(q) || c.nameHi.includes(q)),
    );
  }, [season, search]);

  return (
    <ScreenContainer padded={false}>
      <HeaderBar title={t.cropAdvisory} subtitle={`${filtered.length} crops`} />
      <View style={{ paddingHorizontal: spacing.lg }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: palette.surfaceAlt, borderRadius: 14, paddingHorizontal: 12, marginTop: 8 }}>
          <Ionicons name="search" size={18} color={palette.textMuted} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder={t.searchPlaceholder}
            placeholderTextColor={palette.textSubtle}
            style={{ flex: 1, padding: 10, color: palette.text }}
          />
        </View>

        <SectionHeader title="Filter by season" />
        <FlatList
          data={SEASONS}
          keyExtractor={(s) => s}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <Chip label={item} active={season === item} onPress={() => setSeason(item)} style={{ marginHorizontal: 4 }} />
          )}
        />

        <FlatList
          data={filtered}
          keyExtractor={(c) => c.id}
          scrollEnabled={false}
          contentContainerStyle={{ paddingVertical: 12 }}
          renderItem={({ item }) => {
            const advisory = ADVISORY_BY_CROP[item.id];
            return (
              <AnimatedPressable
                style={{ marginBottom: 8 }}
                onPress={() => {
                  hapticSelection();
                  nav.navigate('CropAdvisoryDetail', { cropId: item.id });
                }}
              >
                <NeumorphCard>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: item.color, marginRight: 12 }} />
                    <View style={{ flex: 1 }}>
                      <Text style={[typography.h4, { color: palette.text }]}>
                        {locale === 'hi' ? item.nameHi : item.name}
                      </Text>
                      <Text style={[typography.caption, { color: palette.textMuted, marginTop: 2 }]}>
                        {item.season} • {advisory?.totalDuration ?? item.durationDays} days • Yield {item.yieldPerAcre} {item.yieldUnit}
                      </Text>
                      <Text style={[typography.caption, { color: palette.textMuted, marginTop: 2 }]} numberOfLines={2}>
                        {locale === 'hi' ? item.tipHi : item.tip}
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={palette.textMuted} />
                  </View>
                </NeumorphCard>
              </AnimatedPressable>
            );
          }}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default CropAdvisoryListScreen;
