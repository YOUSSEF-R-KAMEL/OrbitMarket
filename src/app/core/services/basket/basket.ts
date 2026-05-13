import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IBasket, IBasketItem } from '../../models/IBasket';
import { IProduct } from '../../models/IProduct';

@Injectable({ providedIn: 'root' })
export class BasketService {
  private http = inject(HttpClient);
  baseUrl = 'https://localhost:7147/api/';

  basketSource = signal<IBasket | null>(null);

  basketTotal = computed(() => {
    const basket = this.basketSource();
    if (!basket) return 0;
    return basket.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  });

  getBasket(id: string) {
    return this.http.get<IBasket>(this.baseUrl + 'basket?id=' + id).subscribe({
      next: basket => this.basketSource.set(basket)
    });
  }

  setBasket(basket: IBasket) {
    return this.http.post<IBasket>(this.baseUrl + 'basket', basket).subscribe({
      next: basket => this.basketSource.set(basket)
    });
  }

  addItemToBasket(item: IProduct, quantity = 1) {
    const basket = this.basketSource() ?? this.createBasket();
    const itemToAdd = this.mapProductToBasketItem(item);

    const items = [...basket.items];
    const index = items.findIndex(i => i.productId === itemToAdd.productId);

    if (index === -1) {
      itemToAdd.quantity = quantity;
      items.push(itemToAdd);
    } else {
      items[index].quantity += quantity;
    }

    this.setBasket({ ...basket, items });
  }

  private createBasket(): IBasket {
    const basket: IBasket = {
      id: crypto.randomUUID(),
      items: []
    };
    localStorage.setItem('basket_id', basket.id);
    return basket;
  }

  private mapProductToBasketItem(item: IProduct): IBasketItem {
    return {
      productId: item.id,
      productName: item.name,
      price: item.price,
      quantity: 0,
      pictureUrl: item.pictureUrl,
      brandName: item.productBrand,
      typeName: item.productType
    };
  }

  deleteBasket(id: string) {
    return this.http.delete(this.baseUrl + 'basket?id=' + id).subscribe({
      next: () => {
        this.basketSource.set(null);
        localStorage.removeItem('basket_id');
      }
    });
  }
}
