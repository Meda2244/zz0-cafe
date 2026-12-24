import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { toast } from 'ngx-sonner';
import { environment } from '../../environments/environment';
import { IReview, IReviewsResponse } from '../models/ireview';
import { errorMessage } from '../utils/http-error';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private http = inject(HttpClient);
  private apiLink = `${environment.apiLink}/reviews`;

  items = signal<IReview[]>([]);
  average = signal(0);
  count = signal(0);

  async load() {
    try {
      const res = await firstValueFrom(this.http.get<IReviewsResponse>(this.apiLink));
      this.items.set(res?.data ?? []);
      this.count.set(res?.results ?? 0);
      this.average.set(res?.average ?? 0);
    } catch (error) {
      this.items.set([]);
      this.count.set(0);
      this.average.set(0);
    }
  }

  async create(data: { name: string; since?: string; rating: number; text: string }) {
    try {
      await firstValueFrom(this.http.post<{ data: IReview }>(this.apiLink, data));
      await this.load();
      toast.success('Thank you for your review');
      return true;
    } catch (error) {
      toast.error(errorMessage(error));
      return false;
    }
  }

  async remove(id: string) {
    try {
      await firstValueFrom(this.http.delete(`${this.apiLink}/${id}`));
      await this.load();
      toast.success('Review deleted');
    } catch (error) {
      toast.error(errorMessage(error));
    }
  }
}
