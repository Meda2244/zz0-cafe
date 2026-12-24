import { Component, inject } from '@angular/core';
import { MenuService } from '../../../services/menu-service';

@Component({
  selector: 'app-filter',
  imports: [],
  templateUrl: './filter.html'
})
export class Filter {
  menu = inject(MenuService);

  // the categories of the site, the chip sets the same state as the old select
  cats = [
    { id: 'all', num: '00', name: 'All items' },
    { id: 'hot', num: '01', name: 'Hot Drinks' },
    { id: 'iced', num: '02', name: 'Iced Drinks' },
    { id: 'dessert', num: '03', name: 'Desserts' },
    { id: 'bakery', num: '04', name: 'Bakery' }
  ];
}
