import { Component, inject } from '@angular/core';
import { MenuService } from '../../services/menu-service';
import { CartService } from '../../services/cart-service';
import { ProductPanel } from '../../components/product-panel/product-panel';
import { CategoryHero } from '../../components/category-hero/category-hero';
import { Card } from '../../components/card/card';
import { Filter } from '../../components/menu/filter/filter';
import { Sort } from '../../components/menu/sort/sort';
import { Search } from '../../components/menu/search/search';
import { Pagination } from '../../components/menu/pagination/pagination';

@Component({
  selector: 'app-menu',
  imports: [ProductPanel, CategoryHero, Card, Filter, Sort, Search, Pagination],
  templateUrl: './menu.html'
})
export class Menu {
  menu = inject(MenuService);
  cart = inject(CartService);

  ngOnInit() {
    this.menu.load();
  }
}
