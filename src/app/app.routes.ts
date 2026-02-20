import { Routes } from '@angular/router';
import { Categories } from './categories/categories';
import { Product } from './product/product';

export const routes: Routes = [
  { path: '', component: Categories }, 
  { path: 'category/:id', component: Categories }, 
  { path: 'product', component: Product }
];