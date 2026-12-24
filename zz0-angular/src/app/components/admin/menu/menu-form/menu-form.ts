import { Component, effect, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { toast } from 'ngx-sonner';
import { IMenuItem } from '../../../../models/imenuitem';

interface IMenuFormModel {
  name: string;
  cat: string;
  price: number;
  desc: string;
  img: string;
}

@Component({
  selector: 'app-menu-form',
  imports: [FormsModule],
  templateUrl: './menu-form.html'
})
export class MenuForm {
  initial = input<IMenuItem | null>(null);
  submitted = output<Partial<IMenuItem>>();

  form: IMenuFormModel = { name: '', cat: 'hot', price: 0, desc: '', img: 'assets/p-flatwhite.webp' };

  constructor() {
    effect(() => {
      const one = this.initial();
      if (!one) return;
      this.form = { name: one.name, cat: one.cat, price: one.price, desc: one.desc, img: one.img };
    });
  }

  onSubmit() {
    if (this.form.name.trim().length < 3) {
      toast.error('name must be 3 char or more');
      return;
    }
    if (!Number(this.form.price) || Number(this.form.price) < 1) {
      toast.error('price must be a positive number');
      return;
    }
    if (this.form.desc.trim().length < 10) {
      toast.error('desc must be 10 char or more');
      return;
    }

    this.submitted.emit({
      name: this.form.name.trim(),
      cat: this.form.cat,
      price: Number(this.form.price),
      desc: this.form.desc.trim(),
      img: this.form.img
    });
  }
}
