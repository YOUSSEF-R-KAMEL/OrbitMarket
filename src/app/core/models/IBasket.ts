export interface IBasketItem {
  productId: number;
  productName: string;
  price: number;
  quantity: number;
  pictureUrl: string;
  brandName: string;
  typeName: string;
}

export interface IBasket {
  id: string;
  items: IBasketItem[];
  deliveryMethodId?: number;
  paymentIntentId?: string;
  clientSecret?: string;
}
