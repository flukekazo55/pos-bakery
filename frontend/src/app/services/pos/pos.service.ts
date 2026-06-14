import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ApiResponse,
  BootstrapData,
  Category,
  CreateOrderRequest,
  Order,
  Product,
  Seller,
} from '../../shared/stores/pos/pos.model';

@Injectable({ providedIn: 'root' })
export class PosService {
  private readonly baseUrl = `${environment.apiUrl}/api/v1`;

  constructor(private readonly http: HttpClient) {}

  load(): Observable<BootstrapData> {
    return forkJoin({
      catalog: this.http.get<
        ApiResponse<{ categories: Category[]; products: Product[] }>
      >(`${this.baseUrl}/catalog`),
      orders: this.http.get<ApiResponse<Order[]>>(`${this.baseUrl}/orders`),
    }).pipe(
      map(({ catalog, orders }) => ({
        categories: this.requireData(catalog).categories,
        products: this.requireData(catalog).products,
        orders: this.requireData(orders),
      })),
    );
  }

  login(pin: string): Observable<Seller> {
    return this.http
      .post<ApiResponse<Seller>>(`${this.baseUrl}/auth/pin`, { pin })
      .pipe(map((response) => this.requireData(response)));
  }

  createOrder(request: CreateOrderRequest): Observable<Order> {
    return this.http
      .post<ApiResponse<Order>>(`${this.baseUrl}/orders`, request)
      .pipe(map((response) => this.requireData(response)));
  }

  updateProduct(product: Product): Observable<Product> {
    return this.http
      .put<ApiResponse<Product>>(
        `${this.baseUrl}/products/${product.id}`,
        product,
      )
      .pipe(map((response) => this.requireData(response)));
  }

  createProduct(product: Product): Observable<Product> {
    return this.http
      .post<ApiResponse<Product>>(`${this.baseUrl}/products`, product)
      .pipe(map((response) => this.requireData(response)));
  }

  voidOrder(orderId: number): Observable<Order> {
    return this.http
      .post<ApiResponse<Order>>(
        `${this.baseUrl}/orders/${orderId}/void`,
        {},
      )
      .pipe(map((response) => this.requireData(response)));
  }

  private requireData<T>(response: ApiResponse<T>): T {
    if (response.data === undefined) {
      throw new Error(response.error ?? 'Invalid API response');
    }
    return response.data;
  }
}
