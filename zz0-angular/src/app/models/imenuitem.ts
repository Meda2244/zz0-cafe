export interface IMenuOption {
  id: string;
  name: string;
  extra: number;
}

export interface IMenuItem {
  _id?: string;
  id: number;
  name: string;
  cat: string;
  price: number;
  desc: string;
  specs?: string[];
  img: string;
  cup?: boolean;
  sizes?: IMenuOption[];
  extras?: IMenuOption[];
}
