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
import { useAppState, ApplicationRecord } from '@/state/AppStateProvider';
import type { SchemeStackParamList } from '@/navigation/types';

type Route = RouteProp<SchemeStackParamList, 'SchemeTrack'>;

const STATUS_FLOW: ApplicationRecord['status'][] = ['pending', 'under_review', 'approved', 'disbursed'];

export const SchemeTrackScreen: React.FC = () => {
  const { params } = useRoute<Route>();
  const nav = useNavigation();
  const { palette, spacing, typography } = useTheme();
  const { t } = useI18n();
  const { applications, dispatch } = useAppState();
  const app = applications.find((a) => a.id === params.applicationId);

  useEffect(() => {
    // Simulate progression
    if (!app) return;
    const timers: NodeJS.Timeout[] = [];
    const statuses: ApplicationRecord['status'][] = ['under_review', 'approved', 'disbursed'];
    const start = STATUS_FLOW.indexOf(app.status);
    statuses.slice(Math.max(0, start)).forEach((status, idx) => {
      timers.push(
        setTimeout(
          () => dispatch({ type: 'SET_APPLICATION_STATUS', payload: { id: app.id, status } }),
          (idx + 1) * 3500,
        ),
      );
    });
    return () => timers.forEach(clearTimeout);
  }, [app?.id]);

  if (!app) {
    return (
      <ScreenContainer>
        <HeaderBar title="Track" />
      </ScreenContainer>
    );
  }

  const currentIndex = STATUS_FLOW.indexOf(app.status);

  return (
    <ScreenContainer padded={false}>
      <HeaderBar title={t.trackApplication} subtitle={app.schemeTitle} />
      <View style={{ paddingHorizontal: spacing.lg }}>
        <GradientCard variant="A" contentStyle={{ padding: spacing.lg }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>APPLICATION</Text>
          <Text style={[typography.h2, { color: '#FFFFFF', marginTop: 4 }]}>{app.schemeTitle}</Text>
          <Text style={[typography.body, { color: 'rgba(255,255,255,0.9)', marginTop: 4 }]}>
            Submitted {new Date(app.createdAt).toLocaleDateString()} • Status: {app.status.replace('_', ' ')}
          </Text>
        </GradientCard>

        <SectionHeader title="Status timeline" subtitle="Auto-updates every few seconds (mock)" />
        <NeumorphCard contentStyle={{ padding: 0 }}>
          {STATUS_FLOW.map((st, idx) => {
            const reached = idx <= currentIndex;
            return (
              <View
                key={st}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  padding: spacing.md,
                  borderBottomWidth: idx === STATUS_FLOW.length - 1 ? 0 : StyleSheet.hairlineWidth,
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
                    {reached ? `Completed ${idx === currentIndex ? 'just now' : ''}` : 'Awaiting'}
                  </Text>
                </View>
                {reached && idx === currentIndex ? (
                  <View
                    style={{
                      backgroundColor: palette.primary,
                      paddingHorizontal: 10,
                      paddingVertical: 4,
                      borderRadius: 999,
                    }}
                  >
                    <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 12 }}>CURRENT</Text>
                  </View>
                ) : null}
              </View>
            );
          })}
        </NeumorphCard>

        <SectionHeader title="Applicant details" />
        <NeumorphCard>
          <InfoRow icon="person" label="Name" value={app.applicantName} />
          <InfoRow icon="card" label="Aadhaar" value={app.aadhaar} />
          <InfoRow icon="leaf" label="Land" value={app.land} />
          <InfoRow icon="calendar" label="Submitted" value={new Date(app.createdAt).toLocaleString()} />
        </NeumorphCard>

        <GlassCard style={{ marginTop: 16 }}>
          <Text style={[typography.body, { color: palette.text }]}>
            Next step will happen automatically. You will receive an SMS and push once status updates. Need urgent help? Use the helpline.
          </Text>
        </GlassCard>

        <Button
          title="Back to schemes"
          variant="outline"
          style={{ marginTop: 16, marginBottom: 28 }}
          onPress={() => nav.navigate('SchemesHome' as never)}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default SchemeTrackScreen;
