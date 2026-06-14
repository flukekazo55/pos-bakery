import { createReducer, on } from '@ngrx/store';
import * as PosActions from './pos.action';
import { PosState } from './pos.model';

export const POS_FEATURE_KEY = 'pos';

export const initialState: PosState = {
  seller: null,
  categories: [],
  products: [],
  orders: [],
  cart: [],
  savedOrder: null,
  toast: null,
  screen: 'pos',
  loggedIn: false,
  darkMode: false,
  showSoldOut: true,
  loading: false,
  saving: false,
  error: null,
};

export const posReducer = createReducer(
  initialState,
  on(PosActions.loadPos, (state) => ({ ...state, loading: true, error: null })),
  on(PosActions.loadPosSuccess, (state, { data }) => ({
    ...state,
    ...data,
    loading: false,
  })),
  on(PosActions.loadPosFailure, PosActions.loginFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(PosActions.login, (state) => ({ ...state, loading: true, error: null })),
  on(PosActions.loginSuccess, (state, { seller }) => ({
    ...state,
    seller,
    loggedIn: true,
    loading: false,
    screen: 'pos' as const,
  })),
  on(PosActions.logout, (state) => ({
    ...state,
    seller: null,
    loggedIn: false,
    cart: [],
    savedOrder: null,
    screen: 'pos' as const,
  })),
  on(PosActions.navigate, (state, { screen }) => ({ ...state, screen })),
  on(PosActions.toggleTheme, (state) => ({
    ...state,
    darkMode: !state.darkMode,
  })),
  on(PosActions.toggleSoldOutVisibility, (state) => ({
    ...state,
    showSoldOut: !state.showSoldOut,
  })),
  on(PosActions.addProduct, (state, { product }) => {
    if (product.soldOut) {
      return state;
    }
    const existing = state.cart.find((line) => line.id === product.id);
    const cart = existing
      ? state.cart.map((line) =>
          line.id === product.id
            ? { ...line, quantity: Math.min(99, line.quantity + 1) }
            : line,
        )
      : [
          ...state.cart,
          {
            id: product.id,
            name: product.name,
            nameEn: product.nameEn,
            price: product.price,
            quantity: 1,
          },
        ];
    return { ...state, cart };
  }),
  on(PosActions.updateQuantity, (state, { productId, quantity }) => ({
    ...state,
    cart: state.cart.map((line) =>
      line.id === productId
        ? { ...line, quantity: Math.max(1, Math.min(99, quantity)) }
        : line,
    ),
  })),
  on(PosActions.removeLine, (state, { productId }) => ({
    ...state,
    cart: state.cart.filter((line) => line.id !== productId),
  })),
  on(PosActions.clearCart, (state) => ({ ...state, cart: [] })),
  on(PosActions.completePayment, (state) => ({
    ...state,
    saving: true,
    error: null,
  })),
  on(PosActions.completePaymentSuccess, (state, { order }) => ({
    ...state,
    saving: false,
    savedOrder: order,
    orders: [order, ...state.orders],
  })),
  on(PosActions.completePaymentFailure, (state, { error }) => ({
    ...state,
    saving: false,
    error,
  })),
  on(PosActions.startNewOrder, (state) => {
    const order = state.savedOrder;
    return {
      ...state,
      savedOrder: null,
      cart: [],
      screen: 'pos' as const,
      toast: order
        ? {
            tone: 'success' as const,
            title: 'บันทึกออเดอร์แล้ว',
            message: `ออเดอร์ #${order.id} · ฿${order.total}`,
          }
        : null,
    };
  }),
  on(PosActions.dismissToast, (state) => ({ ...state, toast: null })),
  on(PosActions.updateProduct, (state) => ({
    ...state,
    saving: true,
    error: null,
  })),
  on(PosActions.updateProductSuccess, (state, { product }) => ({
    ...state,
    saving: false,
    products: state.products.map((item) =>
      item.id === product.id ? product : item,
    ),
  })),
  on(PosActions.createProduct, (state) => ({
    ...state,
    saving: true,
    error: null,
  })),
  on(PosActions.createProductSuccess, (state, { product }) => ({
    ...state,
    saving: false,
    products: [...state.products, product],
  })),
  on(
    PosActions.updateProductFailure,
    PosActions.createProductFailure,
    PosActions.voidOrderFailure,
    (state, { error }) => ({
      ...state,
      saving: false,
      error,
    }),
  ),
  on(PosActions.voidOrder, (state) => ({ ...state, saving: true, error: null })),
  on(PosActions.voidOrderSuccess, (state, { order }) => ({
    ...state,
    saving: false,
    orders: state.orders.map((item) => (item.id === order.id ? order : item)),
  })),
  on(PosActions.restoreCart, (state, { cart }) => ({ ...state, cart })),
);
