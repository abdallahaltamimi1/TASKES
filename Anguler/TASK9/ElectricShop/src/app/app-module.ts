import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ShoppingCart } from './shopping-cart/shopping-cart';
import { SpecialOffers } from './special-offers/special-offers';
import { ProductDetails } from './product-details/product-details';
import { ProductCategories } from './product-categories/product-categories';
import { ElectronicsProducts } from './electronics-products/electronics-products';
import { provideHttpClient } from '@angular/common/http';
import { Checkout } from './checkout/checkout';
import { FormsModule } from '@angular/forms';
import { EditProduct } from './edit-product/edit-product';
import { ProductManagement } from './product-management/product-management';

@NgModule({
  declarations: [
    App,
    ShoppingCart,
    SpecialOffers,
    ProductDetails,
    ProductCategories,
    ElectronicsProducts,
    Checkout,
    EditProduct,
    ProductManagement,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
