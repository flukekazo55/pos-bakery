import * as PosActions from './pos.action';
import { Product } from './pos.model';
import { initialState, posReducer } from './pos.reducer';

const product: Product = {
  id: 'p1',
  categoryId: 'classic',
  name: 'เปี๊ยะถั่วเขียว',
  nameEn: 'Mung Bean Pia',
  price: 45,
  tint: 0,
  soldOut: false,
};

describe('posReducer', () => {
  it('merges repeated products into one cart line', () => {
    const first = posReducer(initialState, PosActions.addProduct({ product }));
    const second = posReducer(first, PosActions.addProduct({ product }));

    expect(second.cart.length).toBe(1);
    expect(second.cart[0].quantity).toBe(2);
  });

  it('does not add sold-out products', () => {
    const state = posReducer(
      initialState,
      PosActions.addProduct({ product: { ...product, soldOut: true } }),
    );

    expect(state.cart).toEqual([]);
  });

  it('clamps cart quantities to the supported range', () => {
    const withProduct = posReducer(
      initialState,
      PosActions.addProduct({ product }),
    );
    const state = posReducer(
      withProduct,
      PosActions.updateQuantity({ productId: product.id, quantity: 500 }),
    );

    expect(state.cart[0].quantity).toBe(99);
  });
});
