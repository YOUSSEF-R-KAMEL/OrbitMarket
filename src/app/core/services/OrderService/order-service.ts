import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private http = inject(HttpClient);
  baseUrl = 'https://localhost:7147/api/';

  createOrder(orderToCreate: any) {
    return this.http.post(this.baseUrl + 'orders', orderToCreate);
  }

  getDeliveryMethods() {
    return this.http.get(this.baseUrl + 'orders/deliveryMethods');
  }
}
