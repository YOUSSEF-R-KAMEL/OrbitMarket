import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { IProduct } from '../../core/models/IProduct';

@Component({
  selector: 'app-product-item',
  standalone: true,
  imports: [CommonModule, ButtonModule, TagModule],
  templateUrl: './product-item.html',
  styleUrls: ['./product-item.scss'],
})
export class ProductItem {
  @Input() product!: IProduct;

  addToCart() {
    console.log(this.product);
  }
}