import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Order } from '../Model/order';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private http = inject(HttpClient);

  private apiUrl = 'https://dummyjson.com/docs/carts';

  placeOrder(order: Order) {
    return this.http.post<Order>(this.apiUrl, order);
  }
}