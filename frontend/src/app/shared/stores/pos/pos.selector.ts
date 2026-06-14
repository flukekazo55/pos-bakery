import { createFeatureSelector, createSelector } from '@ngrx/store';
import { POS_FEATURE_KEY } from './pos.reducer';
import { PosState } from './pos.model';

export const selectPosState =
  createFeatureSelector<PosState>(POS_FEATURE_KEY);

export const selectCartTotal = createSelector(selectPosState, (state) =>
  state.cart.reduce((sum, line) => sum + line.price * line.quantity, 0),
);

export const selectCartCount = createSelector(selectPosState, (state) =>
  state.cart.reduce((sum, line) => sum + line.quantity, 0),
);

export const selectTodayStats = createSelector(selectPosState, (state) => {
  const activeOrders = state.orders.filter((order) => !order.voided);
  const sales = activeOrders.reduce((sum, order) => sum + order.total, 0);
  const cash = activeOrders
    .filter((order) => order.method === 'cash')
    .reduce((sum, order) => sum + order.total, 0);
  return {
    sales,
    orders: activeOrders.length,
    cash,
    transfer: sales - cash,
  };
});

export const selectPosVm = createSelector(
  selectPosState,
  selectCartTotal,
  selectCartCount,
  selectTodayStats,
  (state, total, count, stats) => ({ ...state, total, count, stats }),
);
