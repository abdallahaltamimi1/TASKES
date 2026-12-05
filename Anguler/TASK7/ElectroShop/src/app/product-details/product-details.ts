import { Component ,inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../service/product-service';
import { Product } from '../Model/product';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  private productService = inject(ProductService);
route = inject(ActivatedRoute);
product: Product | undefined;

ngOnInit() {
  const id = Number(this.route.snapshot.paramMap.get('id'));
  this.product = this.getProductById(id);
}
getProductById(id: number): Product | undefined {
  return this.productService.showProductDetails(id);
}
calculateDiscountedPrice(product: Product): number {
  return product.price - (product.price * product.discount) / 100;  
}
}
