import { Component } from '@angular/core';
import { signal,inject} from '@angular/core';
import { ActivatedRoute} from '@angular/router';
import { Productservice } from '../service/productservice';
import { Product } from '../Model/product';


@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
      private productService = inject(Productservice);
  private route = inject(ActivatedRoute);

  product = signal<Product | null>(null);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.productService.getProduct(id).subscribe(data => {
      this.product.set(data);
    });
  }

  getFinalPrice(product: Product): number {
    return product.price -
      (product.price * product.discountPercentage / 100);
  }
}
