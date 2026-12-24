import { Component, computed, inject, signal } from '@angular/core';
import { MenuService } from '../../services/menu-service';
import { CartService } from '../../services/cart-service';
import { IMenuItem } from '../../models/imenuitem';

@Component({
  selector: 'app-category-hero',
  imports: [],
  templateUrl: './category-hero.html'
})
export class CategoryHero {
  private menu = inject(MenuService);
  cart = inject(CartService);

  active = signal(0);
  items = computed<IMenuItem[]>(() => this.menu.items().slice(0, 8));
  front = computed<IMenuItem | null>(() => this.items()[this.active()] ?? null);

  next() {
    const total = this.items().length;
    if (!total) return;
    this.active.set((this.active() + 1) % total);
  }

  prev() {
    const total = this.items().length;
    if (!total) return;
    this.active.set((this.active() - 1 + total) % total);
  }

  select(index: number) {
    this.active.set(index);
  }
}
