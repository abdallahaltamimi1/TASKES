import { Component, inject, signal } from '@angular/core';
import { CartService } from '../ServiceCart/cart-service';
import { OrderService } from '../service/order-service';
import { Order } from '../Model/order';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout {

  private cartService = inject(CartService);
  private orderService = inject(OrderService);

  customerName = '';
  email = '';
  phone = '';
  address = '';

  products = this.cartService.cartProducts;

  orderSuccess = signal(false);
  orderError = signal(false);
  submitting = signal(false);

  getGrandTotal(): number {

    let total = 0;

    for (let item of this.products()) {
      total += item.product.price * item.quantity;
    }

    return total;
  }

  placeOrder() {

    if (this.products().length === 0 || this.submitting()) {
      return;
    }

    const order: Order = {
      customerName: this.customerName,
      email: this.email,
      phone: this.phone,
      address: this.address,
      products: this.products(),
      totalPrice: this.getGrandTotal()
    };

    this.submitting.set(true);
    this.orderError.set(false);

    this.orderService.placeOrder(order).subscribe({
      next: (data) => {
        console.log(data);
        this.orderSuccess.set(true);
        this.submitting.set(false);
        this.cartService.cartProducts.set([]);
      },
      error: (error) => {
        console.log(error);
        this.orderError.set(true);
        this.submitting.set(false);
      }
    });
  }
}