import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Productservice } from '../service/productservice';
import { Product } from '../Model/product';

@Component({
  selector: 'app-edit-product',
  standalone: false,
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css'
})
export class EditProduct implements OnInit {

  private route = inject(ActivatedRoute);
  private productService = inject(Productservice);

  id = 0;
  product!: Product;

  ngOnInit() {

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.productService.getProduct(this.id).subscribe({
      next: (data) => {
        this.product = data;
      },
      error: (error) => {
        console.log(error);
      }
    });
  }

  updateProduct() { 

  this.productService.updateProduct(
    this.id,
    this.product
  ).subscribe({

    next: (data) => {
      this.product = data;
      alert('Product updated successfully');
    },

    error: (error) => {
      console.log(error);
      alert('Failed to update product');
    }

  });
}
  }
