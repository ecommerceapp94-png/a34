import { NavigatorScreenParams } from '@react-navigation/native';

export type MandiStackParamList = {
  MandiHome: undefined;
  MandiCropDetail: { cropId: string };
  MandiDetail: { cropId: string; mandiId: string };
  MandiPriceAlert: { cropId: string; mandiId: string };
  MandiMap: { cropId: string; mandiId: string };
};

export type WeatherStackParamList = {
  WeatherHome: undefined;
  WeatherDayDetail: { date: string };
  CropAdvisoryList: undefined;
  CropAdvisoryDetail: { cropId: string };
  PestDiagnosis: { cropId: string };
  TreatmentDetail: { pestId: string };
};

export type SchemeStackParamList = {
  SchemesHome: undefined;
  SchemeDetail: { schemeId: string };
  SchemeApplyForm: { schemeId: string };
  SchemePreview: { schemeId: string; draftId: string };
  SchemeTrack: { applicationId: string };
};

export type MarketStackParamList = {
  MarketHome: undefined;
  ProductDetail: { productId: string };
  Cart: undefined;
  Checkout: undefined;
  OrderTracking: { orderId: string };
};

export type CommunityStackParamList = {
  CommunityHome: undefined;
  AskQuestion: undefined;
  QuestionAnswers: { questionId: string };
  ExpertCall: { expertId: string };
  Meetups: undefined;
  MeetupDetail: { eventId: string };
};

export type RootTabParamList = {
  MandiTab: NavigatorScreenParams<MandiStackParamList>;
  WeatherTab: NavigatorScreenParams<WeatherStackParamList>;
  SchemesTab: NavigatorScreenParams<SchemeStackParamList>;
  MarketTab: NavigatorScreenParams<MarketStackParamList>;
  CommunityTab: NavigatorScreenParams<CommunityStackParamList>;
};
