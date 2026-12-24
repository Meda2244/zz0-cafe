import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { CartDrawer } from '../../components/cart-drawer/cart-drawer';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, Navbar, Footer, CartDrawer],
  templateUrl: './main-layout.html'
})
export class MainLayout {}
