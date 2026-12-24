import { Component } from '@angular/core';
import { Highlight } from '../../directives/highlight';
import { ShortenPipe } from '../../pipes/shorten-pipe';

@Component({
  selector: 'app-dir-test',
  imports: [Highlight, ShortenPipe],
  templateUrl: './dir-test.html'
})
export class DirTest {
  note = 'Hover the card to see the highlight directive, and the pipe shortens this line.';
}
