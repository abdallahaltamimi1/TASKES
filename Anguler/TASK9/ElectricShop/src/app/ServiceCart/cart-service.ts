import { Injectable, signal } from '@angular/core';
import { Product } from '../Model/product';
import { CartItem } from '../Model/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cartProducts = signal<CartItem[]>([]);

  addToCart(product: Product) {

    const items = this.cartProducts();

    const existingItem = items.find(
      item => item.product.id === product.id
    );

    if (existingItem) {
      existingItem.quantity++;
    } else {
      items.push({
        product: product,
        quantity: 1
      });
    }

    this.cartProducts.set([...items]);
  }
}