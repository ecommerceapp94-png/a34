import AsyncStorage from '@react-native-async-storage/async-storage';

export const StorageKeys = {
  favorites: '@kisanx/favorites-v1',
  priceAlerts: '@kisanx/price-alerts-v1',
  history: '@kisanx/history-v1',
  cart: '@kisanx/cart-v1',
  orders: '@kisanx/orders-v1',
  applications: '@kisanx/applications-v1',
  questions: '@kisanx/questions-v1',
  aiHistory: '@kisanx/ai-history-v1',
  notifications: '@kisanx/notifications-v1',
  profile: '@kisanx/profile-v1',
  onboarding: '@kisanx/onboarding-v1',
  lastMandi: '@kisanx/last-mandi-v1',
  lastState: '@kisanx/last-state-v1',
  lastCrop: '@kisanx/last-crop-v1',
  searchHistory: '@kisanx/search-history-v1',
} as const;

export type StorageKey = keyof typeof StorageKeys;

export async function saveJSON<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // swallow
  }
}

export async function loadJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function removeKey(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch {
    // swallow
  }
}

export async function clearAll(): Promise<void> {
  try {
    await AsyncStorage.clear();
  } catch {
    // swallow
  }
}
