import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart-service';
import { OrderService } from '../../services/order-service';

@Component({
  selector: 'app-checkout',
  imports: [RouterLink],
  templateUrl: './checkout.html'
})
export class CheckoutPage {
  private cart = inject(CartService);
  private orders = inject(OrderService);

  orderNumber = signal('');
  total = signal(0);
  itemsCount = signal(0);
  loading = signal(true);
  failed = signal(false);

  async ngOnInit() {
    this.total.set(this.cart.total());
    this.itemsCount.set(this.cart.count());

    // the api places the order and gives it its number, then the cart is emptied
    const order = await this.orders.place(this.cart.deviceId);
    this.loading.set(false);
    if (!order) {
      this.failed.set(true);
      return;
    }

    this.orderNumber.set(order.orderNumber);
    this.total.set(order.total);
    this.itemsCount.set(order.items.reduce((sum, one) => sum + one.qty, 0));
    this.cart.items.set([]);
  }
}
