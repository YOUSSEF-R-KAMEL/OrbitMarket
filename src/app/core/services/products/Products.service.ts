import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IProduct, IProductRes } from '../../models/IProduct';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private http = inject(HttpClient);

  getProducts() {
    return this.http.get<IProductRes>('products');
  }
  getProductById(id: number) {
    return this.http.get<IProduct>(`products/${id}`);
  }
}
