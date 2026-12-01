import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
   private productService = inject(ProductService);

  featuredProducts: Product[] = [];
  totalProducts = 0;
availableProducts = 0;

  ngOnInit(): void {

    this.featuredProducts = this.productService
      .getProducts().slice(0, 3);
      this.productService.getProductCount().subscribe(data => {

  this.totalProducts = data.total;
  this.availableProducts = data.available;

});

  }
}
