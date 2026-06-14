import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import {
  catchError,
  map,
  of,
  switchMap,
  tap,
  timer,
  withLatestFrom,
} from 'rxjs';
import { PosService } from '../../../services/pos/pos.service';
import * as PosActions from './pos.action';
import { selectPosState } from './pos.selector';

@Injectable()
export class PosEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(PosService);
  private readonly store = inject(Store);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PosActions.loadPos),
      switchMap(() =>
        this.service.load().pipe(
          map((data) => PosActions.loadPosSuccess({ data })),
          catchError((error: unknown) =>
            of(PosActions.loadPosFailure({ error: this.errorMessage(error) })),
          ),
        ),
      ),
    ),
  );

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PosActions.login),
      switchMap(({ pin }) =>
        this.service.login(pin).pipe(
          map((seller) => PosActions.loginSuccess({ seller })),
          catchError((error: unknown) =>
            of(PosActions.loginFailure({ error: this.errorMessage(error) })),
          ),
        ),
      ),
    ),
  );

  completePayment$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PosActions.completePayment),
      withLatestFrom(this.store.select(selectPosState)),
      switchMap(([{ payment }, state]) => {
        return this.service.createOrder({ items: state.cart, payment }).pipe(
          map((order) => PosActions.completePaymentSuccess({ order })),
          catchError((error: unknown) =>
            of(
              PosActions.completePaymentFailure({
                error: this.errorMessage(error),
              }),
            ),
          ),
        );
      }),
    ),
  );

  updateProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PosActions.updateProduct),
      switchMap(({ product }) =>
        this.service.updateProduct(product).pipe(
          map((updated) =>
            PosActions.updateProductSuccess({ product: updated }),
          ),
          catchError((error: unknown) =>
            of(
              PosActions.updateProductFailure({
                error: this.errorMessage(error),
              }),
            ),
          ),
        ),
      ),
    ),
  );

  createProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PosActions.createProduct),
      switchMap(({ product }) =>
        this.service.createProduct(product).pipe(
          map((created) =>
            PosActions.createProductSuccess({ product: created }),
          ),
          catchError((error: unknown) =>
            of(
              PosActions.createProductFailure({
                error: this.errorMessage(error),
              }),
            ),
          ),
        ),
      ),
    ),
  );

  voidOrder$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PosActions.voidOrder),
      switchMap(({ orderId }) =>
        this.service.voidOrder(orderId).pipe(
          map((order) => PosActions.voidOrderSuccess({ order })),
          catchError((error: unknown) =>
            of(PosActions.voidOrderFailure({ error: this.errorMessage(error) })),
          ),
        ),
      ),
    ),
  );

  persistCart$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          PosActions.addProduct,
          PosActions.updateQuantity,
          PosActions.removeLine,
          PosActions.clearCart,
          PosActions.startNewOrder,
        ),
        withLatestFrom(this.store.select(selectPosState)),
        tap(([, state]) =>
          localStorage.setItem('pos-bakery-cart', JSON.stringify(state.cart)),
        ),
      ),
    { dispatch: false },
  );

  dismissToast$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PosActions.startNewOrder),
      switchMap(() =>
        timer(3200).pipe(map(() => PosActions.dismissToast())),
      ),
    ),
  );

  private errorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      return error.error?.error ?? error.message;
    }
    return error instanceof Error ? error.message : 'เกิดข้อผิดพลาด';
  }
}
