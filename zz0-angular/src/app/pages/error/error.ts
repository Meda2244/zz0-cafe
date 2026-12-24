import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-error',
  imports: [RouterLink],
  templateUrl: './error.html'
})
export class ErrorPage {
  private route = inject(ActivatedRoute);
  reason = computed(() => this.route.snapshot.queryParamMap.get('reason'));

  title = computed(() => this.reason() === 'forbidden' ? 'Not for this account' : 'This page is not here');
  message = computed(() => this.reason() === 'forbidden'
    ? 'This part of the cafe is for the staff account only.'
    : 'The link you followed does not lead anywhere.');
}
