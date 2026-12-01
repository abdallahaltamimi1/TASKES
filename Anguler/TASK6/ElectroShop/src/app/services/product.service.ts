import { Injectable, Service } from '@angular/core';
import { Product } from '../models/product.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
  {
    id: 1,
    name: 'Laptop',
    description: 'Dell Core i7, 16GB RAM',
    price: 750,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
    isAvailable: true,
    discount: 10
  },
  {
    id: 2,
    name: 'Smartphone',
    description: 'Samsung Galaxy, 128GB',
    price: 450,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    isAvailable: true,
    discount: 0
  },
  {
    id: 3,
    name: 'Keyboard',
    description: 'Mechanical Gaming Keyboard',
    price: 45,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
    isAvailable: true,
    discount: 5
  },
  {
    id: 4,
    name: 'Mouse',
    description: 'Wireless Mouse',
    price: 25,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
    isAvailable: false,
    discount: 0
  },
  {
    id: 5,
    name: 'Headphones',
    description: 'Bluetooth Headphones',
    price: 80,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    isAvailable: true,
    discount: 15
  },
  {
    id: 6,
    name: 'Monitor',
    description: '27-inch Full HD Monitor',
    price: 200,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
    isAvailable: true,
    discount: 10
  },
  {
    id: 7,
    name: 'Smart Watch',
    description: 'Fitness Tracking Watch',
    price: 120,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    isAvailable: false,
    discount: 0
  },
  {
    id: 8,
    name: 'Tablet',
    description: '10-inch Android Tablet',
    price: 350,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
    isAvailable: true,
    discount: 20
  }

  ];
  getProducts(): Product[] {
    return this.products;
  }
getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }
  addProduct(product: Product): void {
  this.products.push(product);
} 
updateProduct(id: number, updatedProduct: Product): void {
  const index = this.products.findIndex(product => product.id === id);
  if (index !== -1) {
    this.products[index] = updatedProduct;
  }
}
deleteProduct(id: number)	: void {
  this.products = this.products.filter(product => product.id !== id);
}
getProductsObservable() {
  return new Observable<Product[]>(observer => {
    observer.next(this.products);
    observer.complete();
  });
}
getProductCount() {

  let total = this.products.length;

  let available = 0;

  for (let product of this.products) {

    if (product.isAvailable == true) {
      available++;
    }

  }

  return of({
    total: total,
    available: available
  });

}
}