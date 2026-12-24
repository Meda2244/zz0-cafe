import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Menu } from './pages/menu/menu';
import { Reservations } from './pages/reservations/reservations';
import { Reviews } from './pages/reviews/reviews';
import { Summary } from './pages/summary/summary';
import { CartPage } from './pages/cart/cart';
import { CheckoutPage } from './pages/checkout/checkout';
import { Profile } from './pages/user/profile/profile';
import { Dashboard } from './pages/admin/dashboard/dashboard';
import { ManageMenu } from './pages/admin/manage-menu/manage-menu';
import { ErrorPage } from './pages/error/error';
import { Login } from './pages/auth/login/login';
import { Signup } from './pages/auth/signup/signup';
import { ConfirmEmail } from './pages/auth/confirm-email/confirm-email';
import { ForgetPassword } from './pages/auth/forget-password/forget-password';
import { ResetPassword } from './pages/auth/reset-password/reset-password';
import { authGuard } from './guards/auth-guard';
import { loginGuard } from './guards/login-guard';
import { roleGuard } from './guards/role-guard';

export const routes: Routes = [
  {
    path: '', component: MainLayout, children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'menu', component: Menu },
      { path: 'reservations', component: Reservations },
      { path: 'about', component: About },
      { path: 'reviews', component: Reviews },
      { path: 'summary', component: Summary },
      { path: 'cart', component: CartPage, canActivate: [authGuard] },
      { path: 'checkout', component: CheckoutPage, canActivate: [authGuard] },
      { path: 'me', component: Profile, canActivate: [authGuard] }
    ]
  },
  {
    path: 'auth', component: AuthLayout, children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: Login, canActivate: [loginGuard] },
      { path: 'signup', component: Signup },
      { path: 'confirm-email', component: ConfirmEmail },
      { path: 'forget-password', component: ForgetPassword },
      { path: 'reset-password', component: ResetPassword },
      { path: 'reset-password/:token', component: ResetPassword }
    ]
  },
  {
    path: 'admin', component: AdminLayout, canActivate: [authGuard, roleGuard], children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard },
      { path: 'manage-menu', component: ManageMenu }
    ]
  },
  { path: 'error', component: ErrorPage },
  { path: '**', component: ErrorPage }
];
