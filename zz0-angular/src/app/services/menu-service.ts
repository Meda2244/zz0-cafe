import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { IMenuItem } from '../models/imenuitem';
import { MENU } from '../data/menu';

interface IMenuResponse {
  success: boolean;
  menuCount: number;
  results: number;
  data: IMenuItem[];
}

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private http = inject(HttpClient);
  private apiLink = `${environment.apiLink}/menu`;

  cat = signal('all');
  search = signal('');
  sort = signal('');
  page = signal(1);
  limit = signal(12);
  items = signal<IMenuItem[]>(MENU);
  loading = signal(true);
  selected = signal<IMenuItem | null>(null);

  // the site filters on the category and on the word she types
  filtered = computed(() => {
    const term = this.search().toLowerCase();
    return this.items().filter(item =>
      (this.cat() === 'all' || item.cat === this.cat()) &&
      (!term || (item.name + ' ' + item.desc).toLowerCase().includes(term))
    );
  });

  // the page only shows the slice she is on
  list = computed(() => {
    const from = (this.page() - 1) * this.limit();
    const sorted = [...this.filtered()].sort((a, b) => {
      const order = this.sort();
      if (order === 'name') return a.name.localeCompare(b.name);
      if (order === '-name') return b.name.localeCompare(a.name);
      if (order === 'price') return a.price - b.price;
      if (order === '-price') return b.price - a.price;
      return 0;
    });
    return sorted.slice(from, from + this.limit());
  });

  async load() {
    this.loading.set(true);
    const cat = this.cat();
    const url = cat === 'all' ? this.apiLink : `${this.apiLink}?cat=${cat}`;

    try {
      const res = await firstValueFrom(this.http.get<IMenuResponse>(url, { params: { limit: 100 } }));
      this.items.set(res?.data ?? []);
    } catch (error) {
      // the api is not running, the menu the site already has stays on screen
      this.items.set(MENU);
    } finally {
      this.loading.set(false);
    }
  }

  async create(body: Partial<IMenuItem>) {
    const next = Math.max(...this.items().map(one => one.id), 0) + 1;
    const res = await firstValueFrom(this.http.post<{ data: IMenuItem }>(this.apiLink, { ...body, id: next }));
    return res.data;
  }

  async update(item: IMenuItem, body: Partial<IMenuItem>) {
    const res = await firstValueFrom(this.http.patch<{ data: IMenuItem }>(`${this.apiLink}/${item.id}`, body));
    return res.data;
  }

  async remove(item: IMenuItem) {
    await firstValueFrom(this.http.delete(`${this.apiLink}/${item.id}`));
  }

  setCat(cat: string) {
    this.cat.set(cat);
    this.page.set(1);
    this.load();
  }

  setSort(sort: string) {
    this.sort.set(sort);
    this.page.set(1);
  }

  setSearch(term: string) {
    this.search.set(term.trim().toLowerCase());
    this.page.set(1);
  }

  open(item: IMenuItem) {
    this.selected.set(item);
  }

  close() {
    this.selected.set(null);
  }

  img(item: IMenuItem | null) {
    return item?.img ?? '';
  }
}
