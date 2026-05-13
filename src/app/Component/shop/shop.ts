import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { IProduct } from '../../core/models/IProduct';
import { BasketService } from '../../core/services/basket/basket';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    ButtonModule,
    CardModule
  ],
  templateUrl: './shop.html',
  styleUrls: ['./shop.scss']
})
export class ShopComponent implements OnInit {
  private http = inject(HttpClient);
  private basketService = inject(BasketService);

  products = signal<IProduct[]>([]);
  baseUrl = 'https://localhost:7147/api/';

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.http.get<any>(this.baseUrl + 'products').subscribe({
      next: (res) => {
        const data = Array.isArray(res?.data) ? res.data : [];
        this.products.set(data);
      },
      error: () => {
        this.products.set([]);
      }
    });
  }

  addToCart(product: IProduct) {
    this.basketService.addItemToBasket(product);
  }

  trackById(index: number, item: IProduct) {
    return item.id;
  }
}
