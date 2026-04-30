import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { NavigationContainer, DefaultTheme, DarkTheme as NavDarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

import { useTheme } from '@/theme/ThemeProvider';
import { useI18n } from '@/i18n/I18nProvider';
import {
  MandiStackParamList,
  WeatherStackParamList,
  SchemeStackParamList,
  MarketStackParamList,
  CommunityStackParamList,
  RootTabParamList,
} from './types';

import MandiHomeScreen from '@/screens/mandi/MandiHomeScreen';
import MandiCropDetailScreen from '@/screens/mandi/MandiCropDetailScreen';
import MandiDetailScreen from '@/screens/mandi/MandiDetailScreen';
import MandiPriceAlertScreen from '@/screens/mandi/MandiPriceAlertScreen';
import MandiMapScreen from '@/screens/mandi/MandiMapScreen';

import WeatherHomeScreen from '@/screens/weather/WeatherHomeScreen';
import WeatherDayDetailScreen from '@/screens/weather/WeatherDayDetailScreen';
import CropAdvisoryListScreen from '@/screens/weather/CropAdvisoryListScreen';
import CropAdvisoryDetailScreen from '@/screens/weather/CropAdvisoryDetailScreen';
import PestDiagnosisScreen from '@/screens/weather/PestDiagnosisScreen';
import TreatmentDetailScreen from '@/screens/weather/TreatmentDetailScreen';

import SchemesHomeScreen from '@/screens/schemes/SchemesHomeScreen';
import SchemeDetailScreen from '@/screens/schemes/SchemeDetailScreen';
import SchemeApplyFormScreen from '@/screens/schemes/SchemeApplyFormScreen';
import SchemePreviewScreen from '@/screens/schemes/SchemePreviewScreen';
import SchemeTrackScreen from '@/screens/schemes/SchemeTrackScreen';

import MarketHomeScreen from '@/screens/market/MarketHomeScreen';
import ProductDetailScreen from '@/screens/market/ProductDetailScreen';
import CartScreen from '@/screens/market/CartScreen';
import CheckoutScreen from '@/screens/market/CheckoutScreen';
import OrderTrackingScreen from '@/screens/market/OrderTrackingScreen';

import CommunityHomeScreen from '@/screens/community/CommunityHomeScreen';
import AskQuestionScreen from '@/screens/community/AskQuestionScreen';
import QuestionAnswersScreen from '@/screens/community/QuestionAnswersScreen';
import ExpertCallScreen from '@/screens/community/ExpertCallScreen';
import MeetupsScreen from '@/screens/community/MeetupsScreen';
import MeetupDetailScreen from '@/screens/community/MeetupDetailScreen';

const Tab = createBottomTabNavigator<RootTabParamList>();
const MandiStack = createNativeStackNavigator<MandiStackParamList>();
const WeatherStack = createNativeStackNavigator<WeatherStackParamList>();
const SchemeStack = createNativeStackNavigator<SchemeStackParamList>();
const MarketStack = createNativeStackNavigator<MarketStackParamList>();
const CommunityStack = createNativeStackNavigator<CommunityStackParamList>();

const MandiNavigator = () => (
  <MandiStack.Navigator screenOptions={{ headerShown: false }}>
    <MandiStack.Screen name="MandiHome" component={MandiHomeScreen} />
    <MandiStack.Screen name="MandiCropDetail" component={MandiCropDetailScreen} />
    <MandiStack.Screen name="MandiDetail" component={MandiDetailScreen} />
    <MandiStack.Screen name="MandiPriceAlert" component={MandiPriceAlertScreen} />
    <MandiStack.Screen name="MandiMap" component={MandiMapScreen} />
  </MandiStack.Navigator>
);

const WeatherNavigator = () => (
  <WeatherStack.Navigator screenOptions={{ headerShown: false }}>
    <WeatherStack.Screen name="WeatherHome" component={WeatherHomeScreen} />
    <WeatherStack.Screen name="WeatherDayDetail" component={WeatherDayDetailScreen} />
    <WeatherStack.Screen name="CropAdvisoryList" component={CropAdvisoryListScreen} />
    <WeatherStack.Screen name="CropAdvisoryDetail" component={CropAdvisoryDetailScreen} />
    <WeatherStack.Screen name="PestDiagnosis" component={PestDiagnosisScreen} />
    <WeatherStack.Screen name="TreatmentDetail" component={TreatmentDetailScreen} />
  </WeatherStack.Navigator>
);

const SchemeNavigator = () => (
  <SchemeStack.Navigator screenOptions={{ headerShown: false }}>
    <SchemeStack.Screen name="SchemesHome" component={SchemesHomeScreen} />
    <SchemeStack.Screen name="SchemeDetail" component={SchemeDetailScreen} />
    <SchemeStack.Screen name="SchemeApplyForm" component={SchemeApplyFormScreen} />
    <SchemeStack.Screen name="SchemePreview" component={SchemePreviewScreen} />
    <SchemeStack.Screen name="SchemeTrack" component={SchemeTrackScreen} />
  </SchemeStack.Navigator>
);

const MarketNavigator = () => (
  <MarketStack.Navigator screenOptions={{ headerShown: false }}>
    <MarketStack.Screen name="MarketHome" component={MarketHomeScreen} />
    <MarketStack.Screen name="ProductDetail" component={ProductDetailScreen} />
    <MarketStack.Screen name="Cart" component={CartScreen} />
    <MarketStack.Screen name="Checkout" component={CheckoutScreen} />
    <MarketStack.Screen name="OrderTracking" component={OrderTrackingScreen} />
  </MarketStack.Navigator>
);

const CommunityNavigator = () => (
  <CommunityStack.Navigator screenOptions={{ headerShown: false }}>
    <CommunityStack.Screen name="CommunityHome" component={CommunityHomeScreen} />
    <CommunityStack.Screen name="AskQuestion" component={AskQuestionScreen} />
    <CommunityStack.Screen name="QuestionAnswers" component={QuestionAnswersScreen} />
    <CommunityStack.Screen name="ExpertCall" component={ExpertCallScreen} />
    <CommunityStack.Screen name="Meetups" component={MeetupsScreen} />
    <CommunityStack.Screen name="MeetupDetail" component={MeetupDetailScreen} />
  </CommunityStack.Navigator>
);

const TabBarBackground: React.FC = () => {
  const { palette, isDark } = useTheme();
  return (
    <View style={StyleSheet.absoluteFill}>
      {Platform.OS !== 'web' ? (
        <BlurView tint={isDark ? 'dark' : 'light'} intensity={40} style={StyleSheet.absoluteFill} />
      ) : null}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: palette.glassFill, borderTopColor: palette.border, borderTopWidth: StyleSheet.hairlineWidth }]} />
    </View>
  );
};

export const RootNavigator: React.FC = () => {
  const { palette, isDark } = useTheme();
  const { t } = useI18n();
  const navTheme = {
    ...(isDark ? NavDarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? NavDarkTheme.colors : DefaultTheme.colors),
      background: palette.background,
      card: palette.surface,
      text: palette.text,
      primary: palette.primary,
      border: palette.border,
    },
  };
  return (
    <NavigationContainer theme={navTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: palette.primary,
          tabBarInactiveTintColor: palette.textMuted,
          tabBarStyle: {
            position: 'absolute',
            left: 12,
            right: 12,
            bottom: Platform.OS === 'ios' ? 20 : 12,
            borderRadius: 24,
            borderTopWidth: 0,
            height: 72,
            paddingBottom: 12,
            paddingTop: 10,
            backgroundColor: 'transparent',
            elevation: 12,
            shadowColor: palette.shadow,
            shadowOpacity: 0.25,
            shadowOffset: { width: 0, height: 8 },
            shadowRadius: 16,
          },
          tabBarBackground: () => <TabBarBackground />,
          tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
          tabBarIcon: ({ focused, color }) => {
            const map: Record<string, keyof typeof Ionicons.glyphMap> = {
              MandiTab: focused ? 'pricetag' : 'pricetag-outline',
              WeatherTab: focused ? 'partly-sunny' : 'partly-sunny-outline',
              SchemesTab: focused ? 'shield-checkmark' : 'shield-checkmark-outline',
              MarketTab: focused ? 'cart' : 'cart-outline',
              CommunityTab: focused ? 'people' : 'people-outline',
            };
            return <Ionicons name={map[route.name] ?? 'ellipse'} size={22} color={color} />;
          },
        })}
      >
        <Tab.Screen name="MandiTab" component={MandiNavigator} options={{ tabBarLabel: t.tabMandi }} />
        <Tab.Screen name="WeatherTab" component={WeatherNavigator} options={{ tabBarLabel: t.tabWeather }} />
        <Tab.Screen name="SchemesTab" component={SchemeNavigator} options={{ tabBarLabel: t.tabSchemes }} />
        <Tab.Screen name="MarketTab" component={MarketNavigator} options={{ tabBarLabel: t.tabMarket }} />
        <Tab.Screen name="CommunityTab" component={CommunityNavigator} options={{ tabBarLabel: t.tabCommunity }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
