import { createAction, props } from '@ngrx/store';
import {
  BootstrapData,
  CartLine,
  Order,
  Payment,
  PosScreen,
  Product,
  Seller,
} from './pos.model';

export const loadPos = createAction('[POS] Load');
export const loadPosSuccess = createAction(
  '[POS] Load Success',
  props<{ data: BootstrapData }>(),
);
export const loadPosFailure = createAction(
  '[POS] Load Failure',
  props<{ error: string }>(),
);
export const login = createAction('[POS] Login', props<{ pin: string }>());
export const loginSuccess = createAction(
  '[POS] Login Success',
  props<{ seller: Seller }>(),
);
export const loginFailure = createAction(
  '[POS] Login Failure',
  props<{ error: string }>(),
);
export const logout = createAction('[POS] Logout');
export const navigate = createAction(
  '[POS] Navigate',
  props<{ screen: PosScreen }>(),
);
export const toggleTheme = createAction('[POS] Toggle Theme');
export const toggleSoldOutVisibility = createAction(
  '[POS] Toggle Sold Out Visibility',
);
export const addProduct = createAction(
  '[POS] Add Product',
  props<{ product: Product }>(),
);
export const updateQuantity = createAction(
  '[POS] Update Quantity',
  props<{ productId: string; quantity: number }>(),
);
export const removeLine = createAction(
  '[POS] Remove Line',
  props<{ productId: string }>(),
);
export const clearCart = createAction('[POS] Clear Cart');
export const completePayment = createAction(
  '[POS] Complete Payment',
  props<{ payment: Payment }>(),
);
export const completePaymentSuccess = createAction(
  '[POS] Complete Payment Success',
  props<{ order: Order }>(),
);
export const completePaymentFailure = createAction(
  '[POS] Complete Payment Failure',
  props<{ error: string }>(),
);
export const startNewOrder = createAction('[POS] Start New Order');
export const dismissToast = createAction('[POS] Dismiss Toast');
export const updateProduct = createAction(
  '[POS] Update Product',
  props<{ product: Product }>(),
);
export const updateProductSuccess = createAction(
  '[POS] Update Product Success',
  props<{ product: Product }>(),
);
export const updateProductFailure = createAction(
  '[POS] Update Product Failure',
  props<{ error: string }>(),
);
export const createProduct = createAction(
  '[POS] Create Product',
  props<{ product: Product }>(),
);
export const createProductSuccess = createAction(
  '[POS] Create Product Success',
  props<{ product: Product }>(),
);
export const createProductFailure = createAction(
  '[POS] Create Product Failure',
  props<{ error: string }>(),
);
export const voidOrder = createAction(
  '[POS] Void Order',
  props<{ orderId: number }>(),
);
export const voidOrderSuccess = createAction(
  '[POS] Void Order Success',
  props<{ order: Order }>(),
);
export const voidOrderFailure = createAction(
  '[POS] Void Order Failure',
  props<{ error: string }>(),
);

export const restoreCart = createAction(
  '[POS] Restore Cart',
  props<{ cart: CartLine[] }>(),
);
