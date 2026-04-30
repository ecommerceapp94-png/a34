import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Toast from 'react-native-toast-message';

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
import { useAppState } from '@/state/AppStateProvider';
import { SCHEME_BY_ID } from '@/data';
import { hapticSuccess } from '@/services/haptics';
import { mockFetch } from '@/services/mockApi';
import type { SchemeStackParamList } from '@/navigation/types';

type Route = RouteProp<SchemeStackParamList, 'SchemePreview'>;
type Nav = NativeStackNavigationProp<SchemeStackParamList, 'SchemePreview'>;

export const SchemePreviewScreen: React.FC = () => {
  const { params } = useRoute<Route>();
  const nav = useNavigation<Nav>();
  const { palette, spacing, typography } = useTheme();
  const { t } = useI18n();
  const { dispatch } = useAppState();
  const [submitting, setSubmitting] = useState(false);
  const scheme = SCHEME_BY_ID[params.schemeId];

  if (!scheme) {
    return (
      <ScreenContainer>
        <HeaderBar title="Preview" />
      </ScreenContainer>
    );
  }

  const onSubmit = async () => {
    setSubmitting(true);
    const appId = `app-${Date.now()}`;
    await mockFetch(() => true, 900);
    dispatch({
      type: 'ADD_APPLICATION',
      payload: {
        id: appId,
        schemeId: scheme.id,
        schemeTitle: scheme.title,
        applicantName: 'Mock Applicant',
        aadhaar: '**** **** 1234',
        land: '2.5 ha',
        status: 'pending',
        createdAt: Date.now(),
      },
    });
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        id: `n-${appId}`,
        title: 'Application submitted',
        body: `${scheme.title} will be reviewed in 3 working days.`,
        read: false,
        createdAt: Date.now(),
      },
    });
    hapticSuccess();
    Toast.show({ type: 'success', text1: t.applicationSubmitted, position: 'bottom' });
    nav.navigate('SchemeTrack', { applicationId: appId });
    setSubmitting(false);
  };

  return (
    <ScreenContainer padded={false}>
      <HeaderBar title={t.preview} subtitle={scheme.title} />
      <View style={{ paddingHorizontal: spacing.lg }}>
        <GradientCard variant="B" contentStyle={{ padding: spacing.lg }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>STEP 2 OF 3</Text>
          <Text style={[typography.h2, { color: '#FFFFFF', marginTop: 4 }]}>Review your details</Text>
          <Text style={[typography.body, { color: 'rgba(255,255,255,0.9)', marginTop: 6 }]}>
            Double-check before submitting. Submitted applications cannot be edited for the first 24 hours.
          </Text>
        </GradientCard>

        <SectionHeader title="Applicant summary" />
        <NeumorphCard>
          <InfoRow icon="person" label="Name" value="Mock Applicant" />
          <InfoRow icon="card" label="Aadhaar" value="**** **** 1234" />
          <InfoRow icon="call" label="Phone" value="+91 90000 00000" />
          <InfoRow icon="home" label="Address" value="Rampur, Varanasi, UP 221005" />
          <InfoRow icon="wallet" label="Bank" value="SBI **** 1234" />
          <InfoRow icon="leaf" label="Land" value="2.5 ha" />
          <InfoRow icon="pricetag" label="Primary crop" value="Wheat" />
        </NeumorphCard>

        <SectionHeader title="Scheme summary" />
        <NeumorphCard>
          <InfoRow icon="document-text" label="Scheme" value={scheme.title} />
          <InfoRow icon="business" label="Ministry" value={scheme.ministry} />
          <InfoRow icon="calendar" label="Launched" value={scheme.launchedOn} />
          <InfoRow icon="call" label="Helpline" value={scheme.helpline} />
        </NeumorphCard>

        <SectionHeader title="Documents attached" />
        <NeumorphCard>
          {scheme.documents.map((d) => (
            <InfoRow key={d} icon="document" label="Doc" value={d} tone="success" />
          ))}
        </NeumorphCard>

        <GlassCard style={{ marginTop: spacing.md }}>
          <Text style={[typography.body, { color: palette.text }]}>
            By submitting, I consent to share the above details with the ministry and relevant implementation agency.
          </Text>
        </GlassCard>

        <Button
          title={submitting ? 'Submitting…' : t.submit}
          variant="gradient"
          block
          loading={submitting}
          onPress={onSubmit}
          style={{ marginTop: 16, marginBottom: 28 }}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default SchemePreviewScreen;
