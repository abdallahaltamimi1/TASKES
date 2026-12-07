import { Component, inject, OnInit } from '@angular/core';
import { Productservice } from '../service/productservice';
import { Product } from '../Model/product';

@Component({
  selector: 'app-product-management',
  standalone: false,
  templateUrl: './product-management.html',
  styleUrl: './product-management.css'
})
export class ProductManagement implements OnInit {

  private productService = inject(Productservice);

  products: Product[] = [];

  selectedProduct: Product | null = null;

  successMessage = '';
  errorMessage = '';

  loading = false;
  submitting = false;

  ngOnInit() {
    this.getProducts();
  }

  // GET All Products
  getProducts() {

    this.loading = true;

    this.productService.getProducts().subscribe({

      next: (data) => {
        this.products = data.products;
        this.loading = false;
      },

      error: (error) => {
        console.log(error);
        this.errorMessage = 'Failed to load products';
        this.loading = false;
      }

    });
  }

  // GET Product By ID
  editProduct(id: number) {

    this.successMessage = '';
    this.errorMessage = '';
    this.selectedProduct = null;
    this.submitting = true;

    this.productService.getProduct(id).subscribe({

      next: (data) => {

        // Keep previous simulated updates
        const existingProduct = this.products.find(
          product => product.id === id
        );

        this.selectedProduct = {
          ...data,
          ...existingProduct
        };

        this.submitting = false;
      },

      error: (error) => {
        console.log(error);
        this.errorMessage = 'Failed to load product';
        this.submitting = false;
      }

    });
  }

  // PUT - Update Product
  updateProduct() {

    if (!this.selectedProduct || this.submitting) {
      return;
    }

    this.successMessage = '';
    this.errorMessage = '';
    this.submitting = true;

    this.productService.updateProduct(
      this.selectedProduct.id,
      this.selectedProduct
    ).subscribe({

      next: (data) => {

        this.products = this.products.map(
          product => product.id === data.id
            ? data
            : product
        );

        this.selectedProduct = null;

        this.successMessage =
          'Product updated successfully';

        this.submitting = false;
      },

      error: (error) => {
        console.log(error);
        this.errorMessage = 'Failed to update product';
        this.submitting = false;
      }

    });
  }

  // DELETE Product
  deleteProduct(id: number) {

    if (this.submitting) {
      return;
    }

    const confirmed = confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmed) {
      return;
    }

    this.successMessage = '';
    this.errorMessage = '';
    this.submitting = true;

    this.productService.deleteProduct(id).subscribe({

      next: () => {

        this.products = this.products.filter(
          product => product.id !== id
        );

        if (this.selectedProduct?.id === id) {
          this.selectedProduct = null;
        }

        this.successMessage =
          'Product deleted successfully';

        this.submitting = false;
      },

      error: (error) => {
        console.log(error);
        this.errorMessage = 'Failed to delete product';
        this.submitting = false;
      }

    });
  }

  // Cancel Update
  cancelEdit() {
    this.selectedProduct = null;
  }

}