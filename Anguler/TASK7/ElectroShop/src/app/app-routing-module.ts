import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { ProductService } from './service/product-service';
import { Products}from './products/products';
import {NotFound} from './not-found/not-found';
import {ProductDetails } from './product-details/product-details';
import { Categories } from './categories/categories';

import {SpecialOffers} from './special-offers/special-offers';  
const routes: Routes = [
  {path: '', redirectTo: '/home', pathMatch: 'full'},
  {path:'home',component:Home},
  {path: 'products',component:Products},
  {path: 'product/:id',component:ProductDetails},
  {path: 'categories',component:Categories},
  {path: 'special-offers',component:SpecialOffers},
  {path: '**',component:NotFound}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
