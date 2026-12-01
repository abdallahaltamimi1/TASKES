import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-product',
  standalone: false,
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct {

  private productService = inject(ProductService);
  private router = inject(Router);

  product: Product = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    category: '',
    image: '',
    isAvailable: true,
    discount: 0
  };

  addProduct(): void {

    this.product.id = Date.now();

    this.productService.addProduct(this.product);

    this.router.navigate(['/products']);

  }
}