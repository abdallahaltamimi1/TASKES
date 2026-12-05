import { Injectable } from '@angular/core';
import { Product } from '../Model/product';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
private products: Product[] = [
  {
    id: 1,
    name: 'iPhone 13 Pro',
    category: 'Phones',
    description: 'Powerful smartphone with an advanced camera and excellent performance.',
    price: 599,
    discount: 10,
    isAvailable: true,
    image: 'https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/1.webp'
  },
  {
    id: 2,
    name: 'Samsung Galaxy S8',
    category: 'Phones',
    description: 'Samsung smartphone with a beautiful display and reliable performance.',
    price: 249,
    discount: 15,
    isAvailable: true,
    image: 'https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s8/1.webp'
  },
  {
    id: 3,
    name: 'iPhone 5s',
    category: 'Phones',
    description: 'Compact smartphone with a classic design.',
    price: 99,
    discount: 0,
    isAvailable: false,
    image: 'https://cdn.dummyjson.com/product-images/smartphones/iphone-5s/1.webp'
  },
  {
    id: 4,
    name: 'Apple MacBook Pro',
    category: 'Laptops',
    description: 'Professional laptop designed for programming and creative work.',
    price: 1299,
    discount: 10,
    isAvailable: true,
    image: 'https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/1.webp'
  },
  {
    id: 5,
    name: 'Asus Zenbook Pro',
    category: 'Laptops',
    description: 'High-performance laptop with a premium display.',
    price: 899,
    discount: 5,
    isAvailable: true,
    image: 'https://cdn.dummyjson.com/product-images/laptops/asus-zenbook-pro-dual-screen-laptop/1.webp'
  },
  {
    id: 6,
    name: 'Huawei MateBook X Pro',
    category: 'Laptops',
    description: 'Lightweight laptop suitable for students and professionals.',
    price: 749,
    discount: 0,
    isAvailable: false,
    image: 'https://cdn.dummyjson.com/product-images/laptops/huawei-matebook-x-pro/1.webp'
  },
  {
    id: 7,
    name: 'Apple AirPods',
    category: 'Accessories',
    description: 'Wireless earbuds with clear sound and a compact charging case.',
    price: 129,
    discount: 20,
    isAvailable: true,
    image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/1.webp'
  },
  {
    id: 8,
    name: 'Apple AirPods Max',
    category: 'Accessories',
    description: 'Premium wireless headphones with high-quality audio.',
    price: 399,
    discount: 15,
    isAvailable: true,
    image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/1.webp'
  },
  {
    id: 9,
    name: 'Apple Watch',
    category: 'Wearables',
    description: 'Smartwatch with fitness tracking and notifications.',
    price: 299,
    discount: 10,
    isAvailable: true,
    image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/1.webp'
  },
  {
    id: 10,
    name: 'Amazon Echo Plus',
    category: 'Electronics',
    description: 'Smart speaker for music and voice-controlled features.',
    price: 89,
    discount: 25,
    isAvailable: true,
    image: 'https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/1.webp'
  },
  {
    id: 11,
    name: 'iPad Mini',
    category: 'Tablets',
    description: 'Compact tablet suitable for studying and entertainment.',
    price: 349,
    discount: 0,
    isAvailable: true,
    image: 'https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/1.webp'
  },
  {
    id: 12,
    name: 'Samsung Galaxy Tab S8',
    category: 'Tablets',
    description: 'Large-screen tablet designed for productivity and multimedia.',
    price: 499,
    discount: 15,
    isAvailable: false,
    image: 'https://cdn.dummyjson.com/product-images/tablets/samsung-galaxy-tab-s8-plus-grey/1.webp'
  }
];
getProducts(): Product[] {
  return this.products;
}
showProductDetails(productId: number): Product | undefined {
    return this.products.find(product => product.id === productId);
  }
  deleteProduct(productId: number): void {
    this.products = this.products.filter(product => product.id !== productId);
  }
  addProduct(newProduct: Product): void {
    this.products.push(newProduct);
  }
  
  
}