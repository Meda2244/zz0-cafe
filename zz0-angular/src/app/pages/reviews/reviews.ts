import { Component, inject, signal } from '@angular/core';
import { toast } from 'ngx-sonner';
import { AuthService } from '../../services/auth-service';
import { ReviewService } from '../../services/review-service';

@Component({
  selector: 'app-reviews',
  imports: [],
  templateUrl: './reviews.html'
})
export class Reviews {
  reviews = inject(ReviewService);
  authService = inject(AuthService);

  name = signal(this.authService.getUser()?.name ?? '');
  since = signal('');
  rating = signal(5);
  text = signal('');
  saving = signal(false);

  stars = [1, 2, 3, 4, 5];

  ngOnInit() {
    this.reviews.load();
  }

  setRating(value: number) {
    this.rating.set(value);
  }

  starLine(count: number) {
    return '★'.repeat(count) + '☆'.repeat(Math.max(0, 5 - count));
  }

  async submit(event: Event) {
    event.preventDefault();
    if (this.name().trim().length < 2) {
      toast.error('Please write your name');
      return;
    }
    if (this.text().trim().length < 5) {
      toast.error('Please write a short review (at least 5 characters)');
      return;
    }

    this.saving.set(true);
    const ok = await this.reviews.create({
      name: this.name().trim(),
      since: this.since().trim() || undefined,
      rating: this.rating(),
      text: this.text().trim()
    });
    this.saving.set(false);

    if (ok) {
      this.since.set('');
      this.rating.set(5);
      this.text.set('');
    }
  }

  async remove(id: string) {
    await this.reviews.remove(id);
  }
}
