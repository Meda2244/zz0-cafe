import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MenuService } from '../../../services/menu-service';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html'
})
export class Search {
  menu = inject(MenuService);
}
