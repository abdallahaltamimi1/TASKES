import { Component ,inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../service/product-service';
import { Product } from '../Model/product';


@Component({
  selector: 'app-special-offers',
  standalone: false,
  styleUrl: './special-offers.css',
  templateUrl: './special-offers.html',
})
export class SpecialOffers {
  private productService = inject(ProductService);
  products: Product[] = [];
  specialOffers: Product[] = [];

  ngOnInit() {
   this.products = this.productService.getProducts();

this.specialOffers = this.products.filter(
  product => product.discount > 0
);
  }
   getFinalPrice(product: Product): number {
  return product.price - (product.price * product.discount) / 100;
}
  }

