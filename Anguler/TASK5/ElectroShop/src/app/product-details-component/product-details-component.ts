import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsComponent } from '../products-component/products-component';

@Component({
  selector: 'app-product-details-component',
  standalone: false,
  styleUrl: './product-details-component.css',
  templateUrl: './product-details-component.html',
})
export class ProductDetailsComponent {

  id = 0;
  product: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.product = ProductsComponent.products.find(
      p => p.id === this.id
    );

  }
}