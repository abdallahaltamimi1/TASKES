import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { Home } from './home/home';
import { AddProduct } from './add-product/add-product';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [App, Products, ProductDetails, Home, AddProduct],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
