import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { toast } from 'ngx-sonner';
import { environment } from '../../environments/environment';
import { IAvailability, IReservation } from '../models/ireservation';
import { errorMessage } from '../utils/http-error';

interface IListResponse {
  success: boolean;
  data: IReservation[];
}

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private http = inject(HttpClient);
  private apiLink = `${environment.apiLink}/reservations`;

  mine = signal<IReservation[]>([]);
  all = signal<IReservation[]>([]);

  async availability(date: string) {
    try {
      const res = await firstValueFrom(this.http.get<{ data: IAvailability }>(`${this.apiLink}/availability`, { params: { date } }));
      return res.data;
    } catch (error) {
      return null;
    }
  }

  async create(data: Partial<IReservation>) {
    const res = await firstValueFrom(this.http.post<{ data: IReservation }>(this.apiLink, data));
    return res.data;
  }

  async loadMine() {
    // guests have no saved bookings, do not send a request that answers 401
    if (!localStorage.getItem('token')) {
      this.mine.set([]);
      return;
    }
    try {
      const res = await firstValueFrom(this.http.get<IListResponse>(`${this.apiLink}/mine`));
      this.mine.set(res?.data ?? []);
    } catch (error) {
      this.mine.set([]);
    }
  }

  // every booking, the api allows this for the admin only
  async loadAll() {
    try {
      const res = await firstValueFrom(this.http.get<IListResponse>(this.apiLink));
      this.all.set(res?.data ?? []);
    } catch (error) {
      this.all.set([]);
    }
  }

  // a booking can be looked up by its reference, even for a guest who booked signed out
  async lookup(reference: string) {
    const res = await firstValueFrom(this.http.get<{ data: IReservation }>(`${this.apiLink}/${encodeURIComponent(reference)}`));
    return res.data;
  }

  async cancel(reference: string) {
    try {
      await firstValueFrom(this.http.delete(`${this.apiLink}/${encodeURIComponent(reference)}`));
      toast.success(`booking ${reference} is cancelled`);
      await this.loadMine();
      return true;
    } catch (error) {
      toast.error(errorMessage(error));
      return false;
    }
  }
}
