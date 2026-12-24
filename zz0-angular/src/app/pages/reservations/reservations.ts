import { Component, inject, signal } from '@angular/core';
import { toast } from 'ngx-sonner';
import { ReservationService } from '../../services/reservation-service';
import { IAvailability, IReservation } from '../../models/ireservation';
import { errorMessage } from '../../utils/http-error';

@Component({
  selector: 'app-reservations',
  imports: [],
  templateUrl: './reservations.html'
})
export class Reservations {
  private reservationService = inject(ReservationService);

  step = signal(1);
  date = signal(new Date().toISOString().slice(0, 10));
  slot = signal('');
  party = signal(2);
  name = signal('');
  phone = signal('');
  email = signal('');
  notes = signal('');
  availability = signal<IAvailability | null>(null);
  done = signal<IReservation | null>(null);
  saving = signal(false);

  steps = ['When', 'Details', 'Confirm'];

  async when() {
    const open = await this.reservationService.availability(this.date());
    this.availability.set(open);
    this.step.set(1);
  }

  setDate(value: string) {
    this.date.set(value);
    this.slot.set('');
    this.availability.set(null);
  }

  setSlot(value: string) {
    this.slot.set(value);
  }

  changeParty(by: number) {
    this.party.set(Math.min(8, Math.max(1, this.party() + by)));
  }

  toDetails() {
    if (!this.slot()) {
      toast.error('pick the hour you want first');
      return;
    }
    this.step.set(2);
  }

  async confirm() {
    if (this.name().trim().length < 3) {
      toast.error('write the name on the booking');
      return;
    }
    if (this.phone().trim().length < 8) {
      toast.error('we need a phone number to hold the table');
      return;
    }

    this.saving.set(true);
    try {
      const reservation = await this.reservationService.create({
        date: this.date(),
        slot: this.slot(),
        party: this.party(),
        name: this.name().trim(),
        phone: this.phone().trim(),
        email: this.email().trim(),
        notes: this.notes().trim()
      });
      this.done.set(reservation);
      this.step.set(4);
    } catch (error) {
      toast.error(errorMessage(error, 'No table is free for that many guests at this time, try another hour'));
    } finally {
      this.saving.set(false);
    }
  }

  again() {
    this.done.set(null);
    this.slot.set('');
    this.step.set(1);
  }
}
