import { Component ,inject,signal} from '@angular/core';
import { Productservice } from '../service/productservice';
import {  Product } from '../Model/product';


@Component({
  selector: 'app-product-categories',
  standalone: false,
  styleUrl: './product-categories.css',
  templateUrl: './product-categories.html',
})
export class ProductCategories {
private productService = inject(Productservice);
  products=signal< Product[]> ([]);

categories = signal<string[]>([]);
ngOnInit() {
  this.productService.getProducts().subscribe(data => {
    this.products.set(data.products);

    this.categories.set([...new Set(
      this.products().map(product => product.category)
    )]);
  });
}
}
