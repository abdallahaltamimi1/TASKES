export interface Product {
  
 id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  category: string;
  brand?: string;
  thumbnail: string;
  rating: number;
  stock?: number;
  weight?: number;

  dimensions?: {
    width: number;
    height: number;
    depth: number;
}

}

