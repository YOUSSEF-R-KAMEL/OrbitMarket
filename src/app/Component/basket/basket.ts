import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';

import { BasketService } from '../../core/services/basket/basket';
import { IBasketItem } from '../../core/models/IBasket';

@Component({
  selector: 'app-basket',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    InputNumberModule,
    ButtonModule
  ],
  templateUrl: './basket.html',
  styleUrls: ['./basket.scss']
})
export class BasketComponent implements OnInit {

  constructor(public basketService: BasketService) {}

  ngOnInit(): void {}

  incrementQuantity(item: IBasketItem): void {
    item.quantity++;
    this.updateBasket();
  }

  decrementQuantity(item: IBasketItem): void {
    if (item.quantity > 1) {
      item.quantity--;
      this.updateBasket();
    }
  }

  removeItem(item: IBasketItem): void {
    const basket = this.basketService.basketSource();

    if (basket) {
      basket.items = basket.items.filter(
        i => i.productId !== item.productId
      );

      if (basket.items.length > 0) {
        this.basketService.setBasket(basket);
      } else {
        this.deleteBasket(basket.id);
      }
    }
  }

  updateBasket(): void {
    const basket = this.basketService.basketSource();

    if (basket) {
      this.basketService.setBasket(basket);
    }
  }

  deleteBasket(id: string): void {
    this.basketService.deleteBasket(id);
  }
}