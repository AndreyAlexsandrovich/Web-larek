import { Api } from '../base/Api';
import { IOrder, IOrderResponse, IProductsResponse } from '../../types';
import { API_URL } from '../../utils/constants';

export class LarekApi {
  private api: Api;

  constructor(baseUrl: string = API_URL, options: RequestInit = {}) {
    this.api = new Api(baseUrl, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });
  }

  getProducts(): Promise<IProductsResponse> {
    return this.api.get('/product');
  }

  createOrder(order: IOrder): Promise<IOrderResponse> {
    return this.api.post('/order', order);
  }
}