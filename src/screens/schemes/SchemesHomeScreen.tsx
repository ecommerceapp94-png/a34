import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

import ScreenContainer from '@/components/ScreenContainer';
import GradientCard from '@/components/GradientCard';
import NeumorphCard from '@/components/NeumorphCard';
import GlassCard from '@/components/GlassCard';
import SectionHeader from '@/components/SectionHeader';
import Chip from '@/components/Chip';
import Skeleton from '@/components/Skeleton';
import AnimatedPressable from '@/components/AnimatedPressable';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { useAppState } from '@/state/AppStateProvider';
import { SCHEMES } from '@/data';
import { hapticSelection, hapticLight } from '@/services/haptics';
import type { SchemeStackParamList } from '@/navigation/types';
import { mockFetch } from '@/services/mockApi';

type Nav = NativeStackNavigationProp<SchemeStackParamList, 'SchemesHome'>;

const CATEGORIES = ['All', 'Popular', 'New', 'Featured', 'Central', 'State', 'Trending'];

export const SchemesHomeScreen: React.FC = () => {
  const { palette, spacing, typography } = useTheme();
  const { t, locale } = useI18n();
  const nav = useNavigation<Nav>();
  const { applications, favorites, dispatch } = useAppState();
  const [cat, setCat] = useState('All');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  React.useEffect(() => {
    mockFetch(() => true, 450).then(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    if (cat === 'All') return SCHEMES;
    return SCHEMES.filter((s) => s.badge === cat);
  }, [cat]);

  const topApplications = applications.slice(0, 3);

  return (
    <ScreenContainer
      refreshing={refreshing}
      onRefresh={async () => {
        setRefreshing(true);
        hapticLight();
        await new Promise((r) => setTimeout(r, 700));
        setRefreshing(false);
      }}
    >
      <Animated.View entering={FadeInDown.duration(400)}>
        <GradientCard variant="D" contentStyle={{ padding: spacing.xl }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>KISANX • SCHEMES</Text>
          <Text style={[typography.display, { color: '#FFFFFF', marginTop: 4 }]}>{SCHEMES.length} schemes</Text>
          <Text style={[typography.body, { color: 'rgba(255,255,255,0.9)', marginTop: 6 }]}>
            Discover eligibility, benefits, required documents, and apply online for government schemes with KisanX.
          </Text>
        </GradientCard>
      </Animated.View>

      <SectionHeader title="Your applications" subtitle={`${applications.length} total`} actionLabel={topApplications.length > 0 ? 'See all' : undefined} />
      {topApplications.length === 0 ? (
        <GlassCard>
          <Text style={[typography.body, { color: palette.text }]}>
            No applications yet. Explore schemes below and apply in under 2 minutes.
          </Text>
        </GlassCard>
      ) : (
        topApplications.map((a) => (
          <AnimatedPressable
            key={a.id}
            style={{ marginBottom: 8 }}
            onPress={() => nav.navigate('SchemeTrack', { applicationId: a.id })}
          >
            <NeumorphCard>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="document-text" size={22} color={palette.primary} />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={[typography.subtitle, { color: palette.text }]}>{a.schemeTitle}</Text>
                  <Text style={[typography.caption, { color: palette.textMuted }]}>
                    Status: {a.status.replace('_', ' ')} • {new Date(a.createdAt).toLocaleDateString()}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={palette.textMuted} />
              </View>
            </NeumorphCard>
          </AnimatedPressable>
        ))
      )}

      <SectionHeader title="Filter" />
      <FlatList
        data={CATEGORIES}
        keyExtractor={(it) => it}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <Chip
            label={item}
            active={cat === item}
            onPress={() => setCat(item)}
            style={{ marginHorizontal: 4 }}
          />
        )}
      />

      <SectionHeader title="All schemes" subtitle={`${filtered.length} results`} />
      {loading
        ? [0, 1, 2, 3].map((i) => (
            <View key={i} style={{ padding: 14, backgroundColor: palette.surface, borderRadius: 14, marginBottom: 8 }}>
              <Skeleton width="70%" />
              <Skeleton width="50%" style={{ marginTop: 6 }} />
              <Skeleton width="100%" height={40} style={{ marginTop: 10 }} />
            </View>
          ))
        : filtered.map((s, idx) => {
            const isFav = favorites.some((f) => f.id === s.id && f.kind === 'scheme');
            return (
              <Animated.View key={s.id} entering={FadeInDown.delay(idx * 30)}>
                <AnimatedPressable
                  style={{ marginBottom: 8 }}
                  onPress={() => {
                    hapticSelection();
                    nav.navigate('SchemeDetail', { schemeId: s.id });
                  }}
                >
                  <NeumorphCard>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 24,
                          backgroundColor: s.gradient[0],
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Ionicons name={s.icon as any} size={24} color="#FFFFFF" />
                      </View>
                      <View style={{ flex: 1, marginLeft: 12 }}>
                        <Text style={[typography.h4, { color: palette.text }]}>{locale === 'hi' ? s.titleHi : s.title}</Text>
                        <Text style={[typography.caption, { color: palette.textMuted }]} numberOfLines={2}>
                          {s.ministry}
                        </Text>
                      </View>
                      <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: palette.warningSoft }}>
                        <Text style={{ color: palette.warning, fontWeight: '700' }}>{s.badge}</Text>
                      </View>
                    </View>
                    <Text style={[typography.body, { color: palette.text, marginTop: 8 }]} numberOfLines={2}>
                      {locale === 'hi' ? s.summaryHi : s.summary}
                    </Text>
                    <View style={{ flexDirection: 'row', marginTop: 8 }}>
                      <AnimatedPressable
                        onPress={() =>
                          dispatch({
                            type: 'TOGGLE_FAVORITE',
                            payload: {
                              id: s.id,
                              kind: 'scheme',
                              title: s.title,
                              subtitle: s.ministry,
                              createdAt: Date.now(),
                            },
                          })
                        }
                      >
                        <Ionicons name={isFav ? 'heart' : 'heart-outline'} size={18} color={isFav ? palette.danger : palette.textMuted} />
                      </AnimatedPressable>
                      <View style={{ flex: 1 }} />
                      <Text style={[typography.subtitle, { color: palette.primary }]}>View details →</Text>
                    </View>
                  </NeumorphCard>
                </AnimatedPressable>
              </Animated.View>
            );
          })}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default SchemesHomeScreen;
