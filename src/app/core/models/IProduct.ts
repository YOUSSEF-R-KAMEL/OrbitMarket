export interface IProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  pictureUrl: string;
  brandName: string;
  typeName: string;
}

export interface IProductRes {
  pageIndex: number;
  pageSize: number;
  totalCount: number;
  data: IProduct[];
}
