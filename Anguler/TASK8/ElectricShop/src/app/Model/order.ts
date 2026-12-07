import { CartItem } from './cart-item';

export interface Order {
  customerName: string;
  email: string;
  phone: string;
  address: string;
  products: CartItem[];
  totalPrice: number;
}