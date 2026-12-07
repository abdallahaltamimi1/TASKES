import { Component ,inject,signal} from '@angular/core';
import { Productservice } from '../service/productservice';
import {  Product } from '../Model/product';
import { CartService } from '../ServiceCart/cart-service';

@Component({
  selector: 'app-electronics-products',
  standalone: false,
  styleUrl: './electronics-products.css',
  templateUrl: './electronics-products.html',
})
export class ElectronicsProducts {
  private productService = inject(Productservice);
  products = signal<Product[]>([]);
  cartService = inject(CartService);

   ngOnInit() {
  this.productService.getProducts().subscribe(data => {
    this.products.set(data.products);
    console.log(this.products());
    
  });
}
  addToCart(product: Product) {
  this.cartService.addToCart(product);
}
  
}
