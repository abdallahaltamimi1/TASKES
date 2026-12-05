import { Component ,inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../service/product-service';
import { Product } from '../Model/product';
@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {

private productService = inject(ProductService);
products: Product[] = [];

  categories: string[] = [];
  productsByCategory: Product[] = [];
  selectedCategory: string = "";

ngOnInit() {
  this.products = this.productService.getProducts();
  this.products.forEach(product => {
    if (!this.categories.includes(product.category)) {
      this.categories.push(product.category);
    }
  });
 
}
 getProductCount(category: string): number {
    return this.products.filter(product => product.category === category).length;
  }
 getProductsByCategory(category: string): void {
  this.selectedCategory = category;

  this. productsByCategory = this.products.filter(
    product => product.category === category
  );
}
}
