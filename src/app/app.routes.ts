import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/products/product-list/product-list.component').then(
        c => c.ProductListComponent
      )
  },
  {
    path: 'add',
    loadComponent: () =>
      import('./features/products/product-form/product-form.component').then(
        c => c.ProductFormComponent
      )
  },
  {
    path: 'edit/:id',
    loadComponent: () =>
      import('./features/products/product-form/product-form.component').then(
        c => c.ProductFormComponent
      )
  }
];
