import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MenuService } from '../../../services/menu-service';

@Component({
  selector: 'app-sort',
  imports: [FormsModule],
  templateUrl: './sort.html'
})
export class Sort {
  menu = inject(MenuService);
}
