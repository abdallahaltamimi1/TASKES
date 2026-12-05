import { Component ,inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../service/product-service';
import { Product } from '../Model/product';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  products: Product[] = [];
  private productService = inject(ProductService);

  ngOnInit() {
    this.products = this.productService.getProducts();
  }
}
