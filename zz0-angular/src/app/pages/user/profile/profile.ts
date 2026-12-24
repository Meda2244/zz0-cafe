import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { toast } from 'ngx-sonner';
import { AuthService, IMeResponse } from '../../../services/auth-service';
import { OrderService } from '../../../services/order-service';
import { ReservationService } from '../../../services/reservation-service';
import { errorMessage } from '../../../utils/http-error';

interface IProfile {
  name?: string;
  email?: string;
  role?: string;
}

@Component({
  selector: 'app-profile',
  imports: [RouterLink, DatePipe],
  templateUrl: './profile.html'
})
export class Profile {
  private authService = inject(AuthService);
  private router = inject(Router);
  orders = inject(OrderService);
  reservations = inject(ReservationService);
  profile = signal<IProfile | null>(null);

  async ngOnInit() {
    try {
      const res = await this.authService.getProfile() as IMeResponse;
      this.profile.set((res?.user ?? res?.data ?? null) as IProfile | null);
    } catch (error) {
      // an expired or removed account cannot stay on this page
      toast.error(errorMessage(error));
      this.authService.logout();
      this.router.navigateByUrl('/auth/login');
      return;
    }

    await Promise.all([this.orders.loadMine(), this.reservations.loadMine()]);
  }

  async cancel(reference: string) {
    await this.reservations.cancel(reference);
  }
}
