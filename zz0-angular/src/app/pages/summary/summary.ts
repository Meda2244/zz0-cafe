import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart-service';
import { ReservationService } from '../../services/reservation-service';
import { IReservation } from '../../models/ireservation';
import { errorMessage } from '../../utils/http-error';

@Component({
  selector: 'app-summary',
  imports: [RouterLink, FormsModule],
  templateUrl: './summary.html'
})
export class Summary {
  cart = inject(CartService);
  reservations = inject(ReservationService);

  lookupRef = signal('');
  found = signal<IReservation | null>(null);
  lookupError = signal('');
  looking = signal(false);

  ngOnInit() {
    this.cart.load();
    this.reservations.loadMine();
  }

  async lookup() {
    const reference = this.lookupRef().trim().toUpperCase();
    if (!reference) {
      this.lookupError.set('write the booking reference first');
      return;
    }

    this.looking.set(true);
    this.lookupError.set('');
    this.found.set(null);
    try {
      this.found.set(await this.reservations.lookup(reference));
    } catch (error) {
      this.lookupError.set(errorMessage(error, 'No booking found with this reference'));
    } finally {
      this.looking.set(false);
    }
  }

  async cancel(reference: string) {
    const ok = await this.reservations.cancel(reference);
    if (ok && this.found()?.reference === reference) {
      this.found.update(booking => booking ? { ...booking, status: 'cancelled' } : booking);
    }
  }
}
