import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html'
})
export class Sidebar {
  authService = inject(AuthService);
  private router = inject(Router);

  logout() {
    this.authService.logout();
    toast.success('signed out');
    this.router.navigateByUrl('/home');
  }
}
