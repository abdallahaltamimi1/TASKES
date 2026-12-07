import { Injectable,inject} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../Model/product';

@Injectable({
  providedIn: 'root',
})
export class Productservice {
    private http=inject (HttpClient);
    private apiUrl = 'https://dummyjson.com/products';
    getProducts() {
  return this.http.get<{ products: Product[] }>(this.apiUrl);
}
getProduct(id: number) {
  return this.http.get<Product>(`${this.apiUrl}/${id}`);
}
updateProduct(id: number, product: Product) {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, product);
  }

  
  deleteProduct(id: number) {
    return this.http.delete<Product>(`${this.apiUrl}/${id}`);
  }
}