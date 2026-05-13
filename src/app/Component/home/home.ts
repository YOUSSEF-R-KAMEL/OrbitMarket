import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { CarouselModule } from 'primeng/carousel';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    CardModule,
    TagModule,
    CarouselModule
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent {
  categories = [
    {
      name: 'Shoes',
      icon: 'pi pi-shopping-bag',
      color: '#6366f1'
    },
    {
      name: 'Electronics',
      icon: 'pi pi-desktop',
      color: '#10b981'
    },
    {
      name: 'Fashion',
      icon: 'pi pi-star',
      color: '#f59e0b'
    },
    {
      name: 'Accessories',
      icon: 'pi pi-gift',
      color: '#ef4444'
    }
  ];

  featuredProducts = [
    {
      name: 'Nike Air Max',
      price: 120,
      image:
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff'
    },
    {
      name: 'Apple Watch',
      price: 299,
      image:
        'https://images.unsplash.com/photo-1546868871-7041f2a55e12'
    },
    {
      name: 'Gaming Headset',
      price: 89,
      image:
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'
    },
    {
      name: 'Backpack',
      price: 49,
      image:
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff'
    }
  ];

  responsiveOptions = [
    {
      breakpoint: '1024px',
      numVisible: 3,
      numScroll: 1
    },
    {
      breakpoint: '768px',
      numVisible: 2,
      numScroll: 1
    },
    {
      breakpoint: '560px',
      numVisible: 1,
      numScroll: 1
    }
  ];
}
