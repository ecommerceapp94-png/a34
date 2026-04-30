import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { StorageKeys, loadJSON, saveJSON } from '@/services/storage';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  unit: string;
  imageColor: string;
}

export interface FavoriteItem {
  id: string;
  kind: 'crop' | 'mandi' | 'scheme' | 'product' | 'expert';
  title: string;
  subtitle: string;
  createdAt: number;
}

export interface PriceAlertItem {
  id: string;
  cropId: string;
  cropName: string;
  mandiId: string;
  mandiName: string;
  target: number;
  direction: 'above' | 'below';
  createdAt: number;
}

export interface OrderRecord {
  id: string;
  items: CartItem[];
  total: number;
  address: string;
  paymentMode: 'UPI' | 'COD' | 'CARD' | 'NETBANKING';
  status: 'placed' | 'shipped' | 'out_for_delivery' | 'delivered';
  createdAt: number;
}

export interface ApplicationRecord {
  id: string;
  schemeId: string;
  schemeTitle: string;
  applicantName: string;
  aadhaar: string;
  land: string;
  status: 'pending' | 'under_review' | 'approved' | 'disbursed' | 'rejected';
  createdAt: number;
}

export interface QuestionRecord {
  id: string;
  categoryId: string;
  title: string;
  body: string;
  photoTag?: string;
  answers: { expertName: string; body: string; helpful: number; notHelpful: number }[];
  createdAt: number;
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  body: string;
  createdAt: number;
}

export interface NotificationRecord {
  id: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: number;
}

interface AppState {
  hydrated: boolean;
  favorites: FavoriteItem[];
  priceAlerts: PriceAlertItem[];
  cart: CartItem[];
  orders: OrderRecord[];
  applications: ApplicationRecord[];
  questions: QuestionRecord[];
  aiHistory: AIMessage[];
  notifications: NotificationRecord[];
  searchHistory: string[];
  selectedStateId: string;
  selectedCropId: string;
}

type Action =
  | { type: 'HYDRATE'; payload: Partial<AppState> }
  | { type: 'TOGGLE_FAVORITE'; payload: FavoriteItem }
  | { type: 'ADD_ALERT'; payload: PriceAlertItem }
  | { type: 'REMOVE_ALERT'; payload: string }
  | { type: 'ADD_TO_CART'; payload: CartItem }
  | { type: 'UPDATE_CART_ITEM'; payload: { productId: string; quantity: number } }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'CLEAR_CART' }
  | { type: 'PLACE_ORDER'; payload: OrderRecord }
  | { type: 'SET_ORDER_STATUS'; payload: { id: string; status: OrderRecord['status'] } }
  | { type: 'ADD_APPLICATION'; payload: ApplicationRecord }
  | { type: 'SET_APPLICATION_STATUS'; payload: { id: string; status: ApplicationRecord['status'] } }
  | { type: 'ADD_QUESTION'; payload: QuestionRecord }
  | { type: 'RATE_ANSWER'; payload: { questionId: string; answerIndex: number; helpful: boolean } }
  | { type: 'PUSH_AI_MESSAGE'; payload: AIMessage }
  | { type: 'CLEAR_AI_HISTORY' }
  | { type: 'ADD_NOTIFICATION'; payload: NotificationRecord }
  | { type: 'READ_NOTIFICATION'; payload: string }
  | { type: 'PUSH_SEARCH'; payload: string }
  | { type: 'SET_STATE'; payload: string }
  | { type: 'SET_CROP'; payload: string };

const initialState: AppState = {
  hydrated: false,
  favorites: [],
  priceAlerts: [],
  cart: [],
  orders: [],
  applications: [],
  questions: [],
  aiHistory: [],
  notifications: [],
  searchHistory: [],
  selectedStateId: 'up',
  selectedCropId: 'wheat',
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload, hydrated: true };
    case 'TOGGLE_FAVORITE': {
      const exists = state.favorites.find((f) => f.id === action.payload.id && f.kind === action.payload.kind);
      return {
        ...state,
        favorites: exists
          ? state.favorites.filter((f) => !(f.id === action.payload.id && f.kind === action.payload.kind))
          : [action.payload, ...state.favorites],
      };
    }
    case 'ADD_ALERT':
      return { ...state, priceAlerts: [action.payload, ...state.priceAlerts] };
    case 'REMOVE_ALERT':
      return { ...state, priceAlerts: state.priceAlerts.filter((a) => a.id !== action.payload) };
    case 'ADD_TO_CART': {
      const existing = state.cart.find((c) => c.productId === action.payload.productId);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((c) =>
            c.productId === action.payload.productId ? { ...c, quantity: c.quantity + action.payload.quantity } : c,
          ),
        };
      }
      return { ...state, cart: [action.payload, ...state.cart] };
    }
    case 'UPDATE_CART_ITEM':
      return {
        ...state,
        cart: state.cart.map((c) =>
          c.productId === action.payload.productId ? { ...c, quantity: Math.max(1, action.payload.quantity) } : c,
        ),
      };
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((c) => c.productId !== action.payload) };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'PLACE_ORDER':
      return { ...state, cart: [], orders: [action.payload, ...state.orders] };
    case 'SET_ORDER_STATUS':
      return {
        ...state,
        orders: state.orders.map((o) => (o.id === action.payload.id ? { ...o, status: action.payload.status } : o)),
      };
    case 'ADD_APPLICATION':
      return { ...state, applications: [action.payload, ...state.applications] };
    case 'SET_APPLICATION_STATUS':
      return {
        ...state,
        applications: state.applications.map((a) =>
          a.id === action.payload.id ? { ...a, status: action.payload.status } : a,
        ),
      };
    case 'ADD_QUESTION':
      return { ...state, questions: [action.payload, ...state.questions] };
    case 'RATE_ANSWER':
      return {
        ...state,
        questions: state.questions.map((q) =>
          q.id === action.payload.questionId
            ? {
                ...q,
                answers: q.answers.map((ans, idx) =>
                  idx === action.payload.answerIndex
                    ? {
                        ...ans,
                        helpful: ans.helpful + (action.payload.helpful ? 1 : 0),
                        notHelpful: ans.notHelpful + (action.payload.helpful ? 0 : 1),
                      }
                    : ans,
                ),
              }
            : q,
        ),
      };
    case 'PUSH_AI_MESSAGE':
      return { ...state, aiHistory: [...state.aiHistory, action.payload].slice(-80) };
    case 'CLEAR_AI_HISTORY':
      return { ...state, aiHistory: [] };
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.payload, ...state.notifications].slice(0, 100) };
    case 'READ_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.map((n) => (n.id === action.payload ? { ...n, read: true } : n)),
      };
    case 'PUSH_SEARCH':
      return {
        ...state,
        searchHistory: [action.payload, ...state.searchHistory.filter((s) => s !== action.payload)].slice(0, 20),
      };
    case 'SET_STATE':
      return { ...state, selectedStateId: action.payload };
    case 'SET_CROP':
      return { ...state, selectedCropId: action.payload };
    default:
      return state;
  }
}

interface AppStateContextValue extends AppState {
  dispatch: React.Dispatch<Action>;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    (async () => {
      const [favorites, priceAlerts, cart, orders, applications, questions, aiHistory, notifications, searchHistory, selectedStateId, selectedCropId] =
        await Promise.all([
          loadJSON<FavoriteItem[]>(StorageKeys.favorites, []),
          loadJSON<PriceAlertItem[]>(StorageKeys.priceAlerts, []),
          loadJSON<CartItem[]>(StorageKeys.cart, []),
          loadJSON<OrderRecord[]>(StorageKeys.orders, []),
          loadJSON<ApplicationRecord[]>(StorageKeys.applications, []),
          loadJSON<QuestionRecord[]>(StorageKeys.questions, []),
          loadJSON<AIMessage[]>(StorageKeys.aiHistory, []),
          loadJSON<NotificationRecord[]>(StorageKeys.notifications, []),
          loadJSON<string[]>(StorageKeys.searchHistory, []),
          loadJSON<string>(StorageKeys.lastState, 'up'),
          loadJSON<string>(StorageKeys.lastCrop, 'wheat'),
        ]);
      dispatch({
        type: 'HYDRATE',
        payload: {
          favorites,
          priceAlerts,
          cart,
          orders,
          applications,
          questions,
          aiHistory,
          notifications,
          searchHistory,
          selectedStateId,
          selectedCropId,
        },
      });
    })();
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    saveJSON(StorageKeys.favorites, state.favorites);
  }, [state.favorites, state.hydrated]);
  useEffect(() => {
    if (!state.hydrated) return;
    saveJSON(StorageKeys.priceAlerts, state.priceAlerts);
  }, [state.priceAlerts, state.hydrated]);
  useEffect(() => {
    if (!state.hydrated) return;
    saveJSON(StorageKeys.cart, state.cart);
  }, [state.cart, state.hydrated]);
  useEffect(() => {
    if (!state.hydrated) return;
    saveJSON(StorageKeys.orders, state.orders);
  }, [state.orders, state.hydrated]);
  useEffect(() => {
    if (!state.hydrated) return;
    saveJSON(StorageKeys.applications, state.applications);
  }, [state.applications, state.hydrated]);
  useEffect(() => {
    if (!state.hydrated) return;
    saveJSON(StorageKeys.questions, state.questions);
  }, [state.questions, state.hydrated]);
  useEffect(() => {
    if (!state.hydrated) return;
    saveJSON(StorageKeys.aiHistory, state.aiHistory);
  }, [state.aiHistory, state.hydrated]);
  useEffect(() => {
    if (!state.hydrated) return;
    saveJSON(StorageKeys.notifications, state.notifications);
  }, [state.notifications, state.hydrated]);
  useEffect(() => {
    if (!state.hydrated) return;
    saveJSON(StorageKeys.searchHistory, state.searchHistory);
  }, [state.searchHistory, state.hydrated]);
  useEffect(() => {
    if (!state.hydrated) return;
    saveJSON(StorageKeys.lastState, state.selectedStateId);
  }, [state.selectedStateId, state.hydrated]);
  useEffect(() => {
    if (!state.hydrated) return;
    saveJSON(StorageKeys.lastCrop, state.selectedCropId);
  }, [state.selectedCropId, state.hydrated]);

  const value = useMemo<AppStateContextValue>(() => ({ ...state, dispatch }), [state]);

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export const useAppState = (): AppStateContextValue => {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
};

export const useDispatch = () => useAppState().dispatch;

export const useToggleFavorite = () => {
  const dispatch = useDispatch();
  return useCallback((item: FavoriteItem) => dispatch({ type: 'TOGGLE_FAVORITE', payload: item }), [dispatch]);
};
