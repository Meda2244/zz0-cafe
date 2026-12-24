import { IMenuItem } from '../models/imenuitem';

/** The menu keeps the picture as a path, seed rows may hold the whole url. */
export function productImage(item: IMenuItem | null | undefined): string {
  return item?.img ?? '';
}
