import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';
import id from '@angular/common/locales/extra/id';
@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  private productService=inject(ProductService);
  products: Product[] = [];
  ngOnInit(): void {
    this.products = this.productService.getProducts();
  }
   deleteProduct(id: number): void {
  this.productService.deleteProduct(id);

  this.products = this.productService.getProducts();
   this.productService.getProductsObservable().subscribe(data => {
    this.products = data;
})


}
}