import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Toast from 'react-native-toast-message';

import ScreenContainer from '@/components/ScreenContainer';
import HeaderBar from '@/components/HeaderBar';
import NeumorphCard from '@/components/NeumorphCard';
import GradientCard from '@/components/GradientCard';
import SectionHeader from '@/components/SectionHeader';
import Button from '@/components/Button';
import Chip from '@/components/Chip';
import AnimatedPressable from '@/components/AnimatedPressable';
import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import { SCHEME_BY_ID } from '@/data';
import { hapticSelection } from '@/services/haptics';
import type { SchemeStackParamList } from '@/navigation/types';

type Route = RouteProp<SchemeStackParamList, 'SchemeApplyForm'>;
type Nav = NativeStackNavigationProp<SchemeStackParamList, 'SchemeApplyForm'>;

interface FormState {
  name: string;
  fatherName: string;
  aadhaar: string;
  phone: string;
  state: string;
  district: string;
  village: string;
  pincode: string;
  bank: string;
  ifsc: string;
  land: string;
  cropGrown: string;
  farmerCategory: string;
}

const FIELDS: { key: keyof FormState; label: string; placeholder: string; keyboard?: 'default' | 'numeric' | 'phone-pad' }[] = [
  { key: 'name', label: 'Full name (as per Aadhaar)', placeholder: 'Ramesh Kumar Verma' },
  { key: 'fatherName', label: "Father's / Spouse's name", placeholder: 'Suresh Kumar Verma' },
  { key: 'aadhaar', label: 'Aadhaar number', placeholder: 'XXXX-XXXX-XXXX', keyboard: 'numeric' },
  { key: 'phone', label: 'Mobile number', placeholder: '+91', keyboard: 'phone-pad' },
  { key: 'state', label: 'State', placeholder: 'Uttar Pradesh' },
  { key: 'district', label: 'District', placeholder: 'Varanasi' },
  { key: 'village', label: 'Village', placeholder: 'Rampur' },
  { key: 'pincode', label: 'Pin code', placeholder: '221005', keyboard: 'numeric' },
  { key: 'bank', label: 'Bank account number', placeholder: 'Account number', keyboard: 'numeric' },
  { key: 'ifsc', label: 'IFSC code', placeholder: 'SBIN0000123' },
  { key: 'land', label: 'Land area (in hectares)', placeholder: '2.5' },
  { key: 'cropGrown', label: 'Primary crop', placeholder: 'Wheat, Paddy' },
];

const CATEGORIES = ['Small & Marginal', 'Medium', 'Large', 'Tenant', 'Women Farmer', 'Organic'];

export const SchemeApplyFormScreen: React.FC = () => {
  const { params } = useRoute<Route>();
  const nav = useNavigation<Nav>();
  const { palette, spacing, typography, radius } = useTheme();
  const { t } = useI18n();
  const scheme = SCHEME_BY_ID[params.schemeId];

  const [values, setValues] = useState<FormState>({
    name: '',
    fatherName: '',
    aadhaar: '',
    phone: '',
    state: '',
    district: '',
    village: '',
    pincode: '',
    bank: '',
    ifsc: '',
    land: '',
    cropGrown: '',
    farmerCategory: 'Small & Marginal',
  });

  const update = (k: keyof FormState, v: string) => setValues((prev) => ({ ...prev, [k]: v }));

  const handleNext = () => {
    if (!values.name || !values.aadhaar || !values.phone) {
      Toast.show({ type: 'error', text1: 'Missing required fields', text2: 'Name, Aadhaar, and mobile are required.' });
      return;
    }
    nav.navigate('SchemePreview', { schemeId: params.schemeId, draftId: `draft-${Date.now()}` });
  };

  if (!scheme) {
    return (
      <ScreenContainer>
        <HeaderBar title="Form" />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer padded={false}>
      <HeaderBar title={t.apply} subtitle={scheme.title} />
      <View style={{ paddingHorizontal: spacing.lg }}>
        <GradientCard variant="hero" contentStyle={{ padding: spacing.lg }}>
          <Text style={[typography.overline, { color: 'rgba(255,255,255,0.85)' }]}>STEP 1 OF 3</Text>
          <Text style={[typography.h2, { color: '#FFFFFF', marginTop: 4 }]}>Fill your details</Text>
          <Text style={[typography.caption, { color: 'rgba(255,255,255,0.85)', marginTop: 4 }]}>
            Auto-save as you type. You can preview and edit at the next step.
          </Text>
        </GradientCard>

        <SectionHeader title="Farmer category" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {CATEGORIES.map((c) => (
            <Chip key={c} label={c} active={values.farmerCategory === c} onPress={() => update('farmerCategory', c)} />
          ))}
        </View>

        <SectionHeader title="Personal & land details" />
        {FIELDS.map((f) => (
          <View key={f.key} style={{ marginBottom: 10 }}>
            <Text style={[typography.caption, { color: palette.textMuted, marginBottom: 4 }]}>{f.label}</Text>
            <View
              style={{
                backgroundColor: palette.surfaceAlt,
                borderRadius: radius.lg,
                paddingHorizontal: spacing.md,
                borderWidth: StyleSheet.hairlineWidth,
                borderColor: palette.border,
              }}
            >
              <TextInput
                value={values[f.key]}
                onChangeText={(v) => update(f.key, v)}
                placeholder={f.placeholder}
                placeholderTextColor={palette.textSubtle}
                keyboardType={f.keyboard ?? 'default'}
                style={{ padding: 10, color: palette.text }}
              />
            </View>
          </View>
        ))}

        <Button title={t.preview} variant="gradient" block onPress={handleNext} style={{ marginTop: 8, marginBottom: 28 }} />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({});

export default SchemeApplyFormScreen;
