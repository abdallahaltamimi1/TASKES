import { Component ,inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../service/product-service';
import { Product } from '../Model/product';

@Component({
  selector: 'app-not-found',
  standalone: false,
  styleUrl: './not-found.css',
  templateUrl: './not-found.html',
})
export class NotFound {}
