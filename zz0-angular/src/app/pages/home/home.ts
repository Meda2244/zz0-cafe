import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuService } from '../../services/menu-service';
import { CartService } from '../../services/cart-service';
import { ProductPanel } from '../../components/product-panel/product-panel';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductPanel],
  templateUrl: './home.html'
})
export class Home {
  menu = inject(MenuService);
  cart = inject(CartService);

  featured = computed(() => this.menu.items().slice(0, 4));

  ngOnInit() {
    if (!this.menu.items().length) this.menu.load();
  }
}
