import { Component, computed, inject, signal } from '@angular/core';
import { CartService } from '../../services/cart-service';
import { MenuService } from '../../services/menu-service';

@Component({
  selector: 'app-product-panel',
  imports: [],
  templateUrl: './product-panel.html'
})
export class ProductPanel {
  menu = inject(MenuService);
  cart = inject(CartService);

  size = signal('regular');
  extras = signal<string[]>([]);

  item = computed(() => this.menu.selected());
  price = computed(() => {
    const item = this.item();
    if (!item) return 0;
    const chosen = (item.sizes ?? []).find(one => one.id === this.size());
    const added = (item.extras ?? []).filter(one => this.extras().includes(one.id));
    return item.price + (chosen?.extra ?? 0) + added.reduce((sum, one) => sum + one.extra, 0);
  });

  setSize(id: string) {
    this.size.set(id);
  }

  toggleExtra(id: string) {
    const list = this.extras();
    this.extras.set(list.includes(id) ? list.filter(one => one !== id) : [...list, id]);
  }

  add() {
    const item = this.item();
    if (!item) return;
    // a dessert or a bakery item has no sizes, so nothing is sent for the size
    const sizes = item.sizes ?? [];
    const size = sizes.length ? this.size() : '';
    this.cart.add(item, size, this.extras());
    this.close();
  }

  close() {
    this.size.set('regular');
    this.extras.set([]);
    this.menu.close();
  }
}
