import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

import { IProduct, IProductRes } from '../../core/models/IProduct';
import { BasketService } from '../../core/services/basket/basket';
import { ProductsService } from '../../core/services/products/Products.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    CardModule
  ],
  templateUrl: './products.html',
  styleUrls: ['./products.scss']
})
export class Products implements OnInit {

  private basketService = inject(BasketService);
  private productsService = inject(ProductsService);
  private router = inject(Router);

  products = signal<IProduct[]>([]);

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.productsService.getProducts().subscribe({
      next: (res: IProductRes) => {
        this.products.set(res.data);
      },
      error: (err) => {
        console.log(err);
        this.products.set([]);
      }
    });
  }

  goToDetails(id: number) {
    this.router.navigate(['/products', id]);
  }

  addToCart(product: IProduct) {
    this.basketService.addItemToBasket(product);
  }

  trackById(index: number, item: IProduct) {
    return item.id;
  }
}
