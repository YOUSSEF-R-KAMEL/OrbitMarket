import {
  Component,
  OnInit,
  signal,
  inject,
  CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import {
  loadStripe,
  Stripe,
  StripeCardElement
} from '@stripe/stripe-js';

import { StepperModule } from 'primeng/stepper';
import { ButtonModule } from 'primeng/button';

import { PaymentService } from '../../core/services/PaymentService/payment-service';
import { BasketService } from '../../core/services/basket/basket';
import { OrderService } from '../../core/services/OrderService/order-service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule,
    StepperModule,
    ButtonModule
  ],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CheckoutComponent implements OnInit {

  private basketService = inject(BasketService);
  private paymentService = inject(PaymentService);
  private orderService = inject(OrderService);
  private router = inject(Router);

  stripe: Stripe | null = null;
  cardElement?: StripeCardElement;

  loading = signal(false);

  async ngOnInit(): Promise<void> {
    this.stripe = await loadStripe('pk_test_your_key_here');

    const elements = this.stripe?.elements();

    this.cardElement = elements?.create('card') || undefined;

    this.cardElement?.mount('#card-element');
  }

  async processPayment(): Promise<void> {
    const basket = this.basketService.basketSource();

    if (!basket) return;

    this.loading.set(true);

    this.paymentService.createPaymentIntent(basket.id).subscribe({
      next: async (updatedBasket) => {

        const result = await this.stripe?.confirmCardPayment(
          updatedBasket.clientSecret!,
          {
            payment_method: {
              card: this.cardElement!
            }
          }
        );

        if (result?.paymentIntent?.status === 'succeeded') {
          this.executeOrderCreation(basket.id);
        } else {
          this.loading.set(false);
          alert(result?.error?.message);
        }
      },

      error: (err) => {
        this.loading.set(false);
        console.error(err);
      }
    });
  }

  private executeOrderCreation(basketId: string): void {

    const orderData = {
      basketId: basketId,
      deliveryMethodId: 1,

      shippingAddress: {
        firstName: 'Youssef',
        lastName: 'Rafat',
        street: '123 Nile St',
        city: 'Cairo',
        state: 'Cairo',
        zipCode: '12345'
      }
    };

    this.orderService.createOrder(orderData).subscribe({

      next: () => {
        this.basketService.deleteBasket(basketId);
        this.router.navigateByUrl('/checkout/success');
      },

      error: (err) => {
        this.loading.set(false);
        console.error(err);
      }
    });
  }
}