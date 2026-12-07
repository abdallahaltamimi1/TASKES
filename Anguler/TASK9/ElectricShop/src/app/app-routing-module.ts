import { NgModule} from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductCategories } from './product-categories/product-categories';
import { ElectronicsProducts } from './electronics-products/electronics-products';
import { ProductDetails } from './product-details/product-details';
import { SpecialOffers } from './special-offers/special-offers';
import { ShoppingCart } from './shopping-cart/shopping-cart';
import { Checkout } from './checkout/checkout';
import { EditProduct } from './edit-product/edit-product';
import { ProductManagement } from './product-management/product-management';


const routes: Routes = [
  {path: 'categories', component: ProductCategories},
  {path: '', redirectTo: '/categories', pathMatch: 'full'},
  {path:'electronics', component: ElectronicsProducts}, 
{ path: 'product/:id',component: ProductDetails} ,
{path:'special-offers', component: SpecialOffers},
{path: 'shopping-cart', component: ShoppingCart},
{path: 'checkout',component: Checkout},
{
  path: 'edit-product/:id',
  component: EditProduct
},
{path: 'edit-product', component: EditProduct},
{path:'product-management',component:ProductManagement}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
  
 }
