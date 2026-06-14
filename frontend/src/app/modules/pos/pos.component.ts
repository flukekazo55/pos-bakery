import { DOCUMENT } from '@angular/common';
import {
  Component,
  DestroyRef,
  inject,
  OnInit,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import * as PosActions from '../../shared/stores/pos/pos.action';
import {
  CartLine,
  PaymentMethod,
  PosScreen,
  PosState,
  Product,
} from '../../shared/stores/pos/pos.model';
import { selectPosVm } from '../../shared/stores/pos/pos.selector';

type PosViewModel = PosState & {
  total: number;
  count: number;
  stats: { sales: number; orders: number; cash: number; transfer: number };
};

@Component({
  selector: 'app-pos',
  templateUrl: './pos.component.html',
  styleUrl: './pos.component.scss',
})
export class PosComponent implements OnInit {
  readonly store = inject(Store);
  readonly PosActions = PosActions;
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  readonly vm$: Observable<PosViewModel> = this.store.select(selectPosVm);
  readonly keypad = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  pin = '';
  search = '';
  selectedCategory = 'all';
  paymentMethod: PaymentMethod = 'cash';
  tendered = '';
  showProductForm = false;
  newProductName = '';
  newProductNameEn = '';
  newProductCategory = 'classic';
  newProductPrice = '';

  ngOnInit(): void {
    this.store.dispatch(PosActions.loadPos());
    this.restoreCart();
    this.vm$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(({ darkMode }) => {
        this.document.documentElement.dataset['theme'] = darkMode
          ? 'dark'
          : 'light';
      });
  }

  enterPin(digit: string): void {
    if (this.pin.length >= 4) {
      return;
    }
    this.pin += digit;
    if (this.pin.length === 4) {
      window.setTimeout(() => this.submitLogin(), 280);
    }
  }

  removePinDigit(): void {
    this.pin = this.pin.slice(0, -1);
  }

  submitLogin(): void {
    this.store.dispatch(PosActions.login({ pin: this.pin || '0000' }));
    this.pin = '';
  }

  navigate(screen: PosScreen): void {
    this.store.dispatch(PosActions.navigate({ screen }));
    if (screen !== 'payment') {
      this.tendered = '';
    }
  }

  visibleProducts(products: Product[], showSoldOut: boolean): Product[] {
    const query = this.search.trim().toLocaleLowerCase('th-TH');
    return products.filter(
      (product) =>
        (showSoldOut || !product.soldOut) &&
        (this.selectedCategory === 'all' ||
          product.categoryId === this.selectedCategory) &&
        (!query ||
          `${product.name} ${product.nameEn}`
            .toLocaleLowerCase('th-TH')
            .includes(query)),
    );
  }

  categoryCount(products: Product[], categoryId: string): number {
    return categoryId === 'all'
      ? products.length
      : products.filter((product) => product.categoryId === categoryId).length;
  }

  quantityInCart(cart: CartLine[], productId: string): number {
    return cart.find((line) => line.id === productId)?.quantity ?? 0;
  }

  addProduct(product: Product): void {
    this.store.dispatch(PosActions.addProduct({ product }));
  }

  updateQuantity(productId: string, quantity: number): void {
    this.store.dispatch(
      PosActions.updateQuantity({ productId, quantity }),
    );
  }

  removeLine(productId: string): void {
    this.store.dispatch(PosActions.removeLine({ productId }));
  }

  enterCash(digit: string): void {
    if (this.tendered.length < 7) {
      this.tendered = this.tendered === '0' ? digit : this.tendered + digit;
    }
  }

  tenderedAmount(): number {
    return Number.parseInt(this.tendered || '0', 10);
  }

  quickCash(total: number): number[] {
    return [...new Set([total, 100, 500, 1000])].slice(0, 3);
  }

  completeCash(total: number): void {
    const tendered = this.tenderedAmount();
    if (tendered < total) {
      return;
    }
    this.store.dispatch(
      PosActions.completePayment({
        payment: {
          method: 'cash',
          tendered,
          change: tendered - total,
        },
      }),
    );
  }

  completeTransfer(total: number): void {
    this.store.dispatch(
      PosActions.completePayment({
        payment: { method: 'transfer', tendered: total, change: 0 },
      }),
    );
  }

  saveProduct(product: Product, price: string, soldOut: boolean): void {
    const parsedPrice = Number(price);
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      return;
    }
    this.store.dispatch(
      PosActions.updateProduct({
        product: { ...product, price: parsedPrice, soldOut },
      }),
    );
  }

  createProduct(): void {
    const price = Number(this.newProductPrice);
    if (
      !this.newProductName.trim() ||
      !this.newProductNameEn.trim() ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      return;
    }
    this.store.dispatch(
      PosActions.createProduct({
        product: {
          id: '',
          categoryId: this.newProductCategory,
          name: this.newProductName.trim(),
          nameEn: this.newProductNameEn.trim(),
          price,
          tint: 1,
          soldOut: false,
        },
      }),
    );
    this.newProductName = '';
    this.newProductNameEn = '';
    this.newProductPrice = '';
    this.showProductForm = false;
  }

  printReceipt(): void {
    window.print();
  }

  trackById(_index: number, item: { id: string | number }): string | number {
    return item.id;
  }

  private restoreCart(): void {
    const raw = localStorage.getItem('pos-bakery-cart');
    if (!raw) {
      return;
    }
    try {
      this.store.dispatch(
        PosActions.restoreCart({ cart: JSON.parse(raw) as CartLine[] }),
      );
    } catch {
      localStorage.removeItem('pos-bakery-cart');
    }
  }
}
