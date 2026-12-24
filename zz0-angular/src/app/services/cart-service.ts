import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { toast } from 'ngx-sonner';
import { environment } from '../../environments/environment';
import { ICart, ICartLine } from '../models/icart';
import { IMenuItem } from '../models/imenuitem';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private http = inject(HttpClient);
  private apiLink = `${environment.apiLink}/cart`;
  private key = 'zz0-cart-id';

  deviceId = localStorage.getItem(this.key) ?? this.startDevice();

  items = signal<ICartLine[]>([]);
  open = signal(false);

  count = computed(() => this.items().reduce((total, line) => total + line.qty, 0));
  total = computed(() => this.items().reduce((total, line) => total + line.price * line.qty, 0));

  private startDevice() {
    const id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    localStorage.setItem(this.key, id);
    return id;
  }

  private read(cart: ICart) {
    this.items.set(cart?.items ?? []);
  }

  async load() {
    try {
      const res = await firstValueFrom(this.http.get<{ data: ICart }>(`${this.apiLink}/${this.deviceId}`));
      this.read(res.data);
    } catch (error) {
      // the api is not running, the lines already on this device stay
    }
  }

  async add(item: IMenuItem, size = '', extras: string[] = []) {
    try {
      const res = await firstValueFrom(this.http.post<{ data: ICart }>(`${this.apiLink}/${this.deviceId}/items`, {
        itemId: item.id,
        qty: 1,
        size,
        extras
      }));
      this.read(res.data);
      toast.success(`${item.name} added to cart`);
    } catch (error: any) {
      // only an unreachable api falls back to this device, a refused add is shown as it is
      if (error?.status === 0) {
        this.addHere(item, size, extras);
        toast.success(`${item.name} added to cart`);
        return;
      }
      toast.error(error?.error?.message ?? `${item.name} is not added`);
    }
  }

  // the line is kept here when the api does not answer
  private addHere(item: IMenuItem, size: string, extras: string[]) {
    const key = [item.id, size || 'regular', [...extras].sort().join('+')].join('-');
    const lines = this.items().map(one => ({ ...one }));
    const line = lines.find(one => one.key === key);

    if (line) {
      line.qty += 1;
    } else {
      const chosen = (item.sizes ?? []).find(one => one.id === size);
      const added = (item.extras ?? []).filter(one => extras.includes(one.id));
      lines.push({
        key,
        itemId: item.id,
        name: item.name,
        size: size || 'regular',
        extras,
        price: item.price + (chosen?.extra ?? 0) + added.reduce((sum, one) => sum + one.extra, 0),
        qty: 1
      });
    }

    this.items.set(lines);
  }

  async setQuantity(line: ICartLine, qty: number) {
    try {
      if (qty < 1) {
        const res = await firstValueFrom(this.http.delete<{ data: ICart }>(`${this.apiLink}/${this.deviceId}/items/${encodeURIComponent(line.key)}`));
        this.read(res.data);
        return;
      }
      const res = await firstValueFrom(this.http.patch<{ data: ICart }>(`${this.apiLink}/${this.deviceId}/items/${encodeURIComponent(line.key)}`, { qty }));
      this.read(res.data);
    } catch (error) {
      this.items.set(qty < 1
        ? this.items().filter(one => one.key !== line.key)
        : this.items().map(one => one.key === line.key ? { ...one, qty } : one));
    }
  }

  async remove(line: ICartLine) {
    await this.setQuantity(line, 0);
    toast.success(`${line.name} removed from cart`);
  }

  async clear() {
    try {
      await firstValueFrom(this.http.delete(`${this.apiLink}/${this.deviceId}`));
    } catch (error) {
      console.log(error);
    }
    this.items.set([]);
  }

  toggle() {
    this.open.set(!this.open());
  }

  close() {
    this.open.set(false);
  }
}
