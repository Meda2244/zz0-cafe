import { Component, input } from '@angular/core';

@Component({
  selector: 'app-admin-card',
  imports: [],
  templateUrl: './admin-card.html'
})
export class AdminCard {
  title = input<string>('');
  value = input<number>(0);
}
