import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toast } from 'ngx-sonner';
import { MenuService } from '../../../services/menu-service';
import { ReservationService } from '../../../services/reservation-service';
import { OrderService } from '../../../services/order-service';
import { AdminCard } from '../../../components/admin-card/admin-card';
import { errorMessage } from '../../../utils/http-error';

@Component({
  selector: 'app-dashboard',
  imports: [AdminCard, RouterLink, DatePipe],
  templateUrl: './dashboard.html'
})
export class Dashboard {
  menu = inject(MenuService);
  reservations = inject(ReservationService);
  orders = inject(OrderService);

  statuses = ['placed', 'ready', 'collected', 'cancelled'];

  menuCount = computed(() => this.menu.items().length);
  bookingsCount = computed(() => this.reservations.all().length);
  ordersCount = computed(() => this.orders.all().length);

  ngOnInit() {
    this.menu.load();
    this.reservations.loadAll();
    this.orders.loadAll();
  }

  async changeStatus(id: string, status: string) {
    try {
      await this.orders.setStatus(id, status);
      toast.success(`Order updated to ${status}`);
    } catch (error) {
      toast.error(errorMessage(error));
    }
  }
}
