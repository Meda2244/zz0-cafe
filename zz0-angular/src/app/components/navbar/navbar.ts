import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../services/cart-service';
import { AuthService } from '../../services/auth-service';
import { ThemeService } from '../../services/theme-service';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, ThemeToggle],
  templateUrl: './navbar.html'
})
export class Navbar {
  cart = inject(CartService);
  authService = inject(AuthService);
  theme = inject(ThemeService);
  private router = inject(Router);

  logout() {
    this.authService.logout();
    this.cart.close();
    this.router.navigateByUrl('/home');
  }

  ngOnInit() {
    this.cart.load();
  }
}
