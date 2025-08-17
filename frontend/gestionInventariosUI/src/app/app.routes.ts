import { Routes } from '@angular/router';
import { ProductList } from "./features/products/product-list/product-list";
import { TransactionsList } from './features/transactions/transactions-list/transactions-list';

export const routes: Routes = [
  { path: 'products-list', component:  ProductList},
  { path: 'transactions-list', component: TransactionsList },
  { path: '',   redirectTo: '/products-list', pathMatch: 'full' }
];
