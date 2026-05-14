import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { IProduct } from '../../core/models/IProduct';
import { ProductsService } from '../../core/services/products/Products.service';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './product-details.html',
  styleUrls: ['./product-details.scss']
})
export class ProductDetails implements OnInit {

private route = inject(ActivatedRoute);
  private productsService = inject(ProductsService);

  product = signal<IProduct | null>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.productsService.getProductById(id).subscribe({
      next: (res) => {
        this.product.set(res);
      },
      error: () => {
        this.product.set(null);
      }
    });
  }
}
