import { Injectable, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly key = 'zz0-theme';

  theme = signal<Theme>(this.readSaved());

  constructor() {
    this.apply(this.theme());
  }

  private readSaved(): Theme {
    const saved = localStorage.getItem(this.key);
    return saved === 'light' || saved === 'dark' ? saved : 'light';
  }

  private apply(theme: Theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
  }

  set(theme: Theme) {
    this.theme.set(theme);
    localStorage.setItem(this.key, theme);
    this.apply(theme);
  }

  toggle() {
    this.set(this.theme() === 'dark' ? 'light' : 'dark');
  }
}
