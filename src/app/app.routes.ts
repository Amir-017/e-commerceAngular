import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { EditeProduct } from './components/edite-product/edite-product';
import { AddProduct } from './components/add-product/add-product';

export const routes: Routes = [
  {path:'',component:Home},
  {path:'edite/:id',component:EditeProduct},
  {path:'post',component:AddProduct},
  { path: 'add-product', component: AddProduct }
];
