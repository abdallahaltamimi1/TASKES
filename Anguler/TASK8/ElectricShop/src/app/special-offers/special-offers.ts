import { Component ,inject,signal} from '@angular/core';
import { Productservice } from '../service/productservice';
import {  Product } from '../Model/product';


@Component({
  selector: 'app-special-offers',
  standalone: false,
  styleUrl: './special-offers.css',
  templateUrl: './special-offers.html',
})
export class SpecialOffers {
   private productService = inject(Productservice);

  specialOffers = signal<Product[]>([]);

  ngOnInit() {
    this.productService.getProducts().subscribe(data => {

      this.specialOffers.set(
        data.products.filter(product => product.discountPercentage > 0)
      );

    });
  }

  getFinalPrice(product: Product): number {
    return product.price -
      (product.price * product.discountPercentage / 100);
  }
}
