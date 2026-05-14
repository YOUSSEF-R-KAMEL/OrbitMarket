import { Routes } from '@angular/router';
import { Basket } from './Component/basket/basket';
import { LoginComponent } from './Component/login/login';
import { Home} from './Component/home/home';
import { authGuard } from './core/authGuard/auth-guard-guard';
import { Products } from './Component/products/products';
import { ProductDetails } from './Component/product-item/product-details';
export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'products',
    component: Products,
  },
    {
    path: 'products/:id',
    component: ProductDetails,
  },
  {
    path: 'basket',
    component: Basket,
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
