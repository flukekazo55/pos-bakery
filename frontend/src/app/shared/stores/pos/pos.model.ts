export type PosScreen = 'pos' | 'payment' | 'history' | 'settings';
export type PaymentMethod = 'cash' | 'transfer';

export interface Seller {
  id: string;
  name: string;
  nameEn: string;
  role: string;
}

export interface Category {
  id: string;
  label: string;
  labelEn: string;
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  nameEn: string;
  price: number;
  badge?: string;
  imageUrl?: string;
  tint: number;
  soldOut: boolean;
}

export interface CartLine {
  id: string;
  name: string;
  nameEn: string;
  price: number;
  quantity: number;
}

export interface Payment {
  method: PaymentMethod;
  tendered: number;
  change: number;
}

export interface Order {
  id: number;
  createdAt: string;
  time: string;
  itemCount: number;
  total: number;
  method: PaymentMethod;
  items: CartLine[];
  payment: Payment;
  voided: boolean;
}

export interface ToastMessage {
  tone: 'success' | 'danger' | 'info';
  title: string;
  message: string;
}

export interface PosState {
  seller: Seller | null;
  categories: Category[];
  products: Product[];
  orders: Order[];
  cart: CartLine[];
  savedOrder: Order | null;
  toast: ToastMessage | null;
  screen: PosScreen;
  loggedIn: boolean;
  darkMode: boolean;
  showSoldOut: boolean;
  loading: boolean;
  saving: boolean;
  error: string | null;
}

export interface BootstrapData {
  categories: Category[];
  products: Product[];
  orders: Order[];
}

export interface CreateOrderRequest {
  items: CartLine[];
  payment: Payment;
}

export interface ApiResponse<T> {
  message?: string;
  data?: T;
  error?: string;
}
