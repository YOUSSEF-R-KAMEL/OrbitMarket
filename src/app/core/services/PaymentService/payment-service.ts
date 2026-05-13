import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { IBasket } from '../../models/IBasket';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  private http = inject(HttpClient);
  baseUrl = 'https://localhost:7147/api/';

  createPaymentIntent(basketId: string) {
    return this.http.post<IBasket>(this.baseUrl + 'payments/' + basketId, {});
  }
}
