import { Routes } from '@angular/router';

import { ShopComponent } from './Component/shop/shop';
import { BasketComponent } from './Component/basket/basket';
import { LoginComponent } from './Component/login/login';
import { HomeComponent } from './Component/home/home';

import { authGuard } from './core/authGuard/auth-guard-guard';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'shop',
    component: ShopComponent,
  },
  {
    path: 'basket',
    component: BasketComponent,
  },
  {
    path: 'checkout',
    canActivate: [authGuard],
    loadComponent: () => import('./Component/checkout/checkout').then((c) => c.CheckoutComponent),
  },
  {
    path: 'account/login',
    component: LoginComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
