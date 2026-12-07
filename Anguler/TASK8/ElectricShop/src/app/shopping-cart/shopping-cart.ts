import { Component, inject } from '@angular/core';
import { CartService } from '../ServiceCart/cart-service';
import { CartItem } from '../Model/cart-item';

@Component({
  selector: 'app-shopping-cart',
  standalone: false,
  templateUrl: './shopping-cart.html',
  styleUrl: './shopping-cart.css'
})
export class ShoppingCart {

  private cartService = inject(CartService);

  products = this.cartService.cartProducts;

  getSubtotal(item: CartItem): number {
    return item.product.price * item.quantity;
  }

  getGrandTotal(): number {

    let total = 0;

    for (let item of this.products()) {
      total += this.getSubtotal(item);
    }

    return total;
  }
}