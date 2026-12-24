export interface ICartLine {
  key: string;
  itemId: number;
  name: string;
  size: string;
  extras: string[];
  price: number;
  qty: number;
}

export interface ICart {
  deviceId: string;
  items: ICartLine[];
  count: number;
  subtotal: number;
  total: number;
}
