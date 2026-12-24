import { ICartLine } from './icart';

export interface IOrder {
  _id: string;
  orderNumber: string;
  items: ICartLine[];
  subtotal: number;
  total: number;
  status: string;
  createdAt: string;
}
