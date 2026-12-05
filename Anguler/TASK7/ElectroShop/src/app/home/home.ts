import { Component ,inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../service/product-service';
import { Product } from '../Model/product';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  products: Product[] = [];
 private productService = inject(ProductService);
  welcome = 'welcome to electroshop';
description = 'Explore phones, laptops, and accessories in one place.';
  ngOnInit() {
    this.products = this.productService.getProducts();
  }
  numberOfProducts(): number {
    return this.products.length;
  }
  numberOfAvailableProducts(): number {
    return this.products.filter(product => product.isAvailable).length;
  }
  numberOfDiscountedProducts(): number {
    return this.products.filter(product => product.discount > 0).length;
  }
}

