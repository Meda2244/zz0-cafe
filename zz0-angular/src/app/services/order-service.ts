import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { toast } from 'ngx-sonner';
import { environment } from '../../environments/environment';
import { IOrder } from '../models/iorder';
import { errorMessage } from '../utils/http-error';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private http = inject(HttpClient);
  private apiLink = `${environment.apiLink}/orders`;

  mine = signal<IOrder[]>([]);
  all = signal<IOrder[]>([]);

  // the cart of this device becomes an order on the api
  async place(deviceId: string) {
    try {
      const res = await firstValueFrom(this.http.post<{ data: IOrder }>(this.apiLink, { deviceId }));
      return res.data;
    } catch (error) {
      toast.error(errorMessage(error));
      return null;
    }
  }

  async loadMine() {
    // guests have no saved orders, do not send a request that answers 401
    if (!localStorage.getItem('token')) {
      this.mine.set([]);
      return;
    }
    try {
      const res = await firstValueFrom(this.http.get<{ data: IOrder[] }>(`${this.apiLink}/mine`));
      this.mine.set(res?.data ?? []);
    } catch (error) {
      this.mine.set([]);
    }
  }

  async loadAll() {
    try {
      const res = await firstValueFrom(this.http.get<{ data: IOrder[] }>(this.apiLink));
      this.all.set(res?.data ?? []);
    } catch (error) {
      this.all.set([]);
    }
  }

  async setStatus(id: string, status: string) {
    const res = await firstValueFrom(this.http.patch<{ data: IOrder }>(`${this.apiLink}/${id}/status`, { status }));
    this.all.update(list => list.map(one => (one._id === id ? res.data : one)));
    return res.data;
  }
}
