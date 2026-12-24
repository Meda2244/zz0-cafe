import { Component, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { toast } from 'ngx-sonner';
import { MenuForm } from '../menu-form/menu-form';
import { MenuService } from '../../../../services/menu-service';
import { IMenuItem } from '../../../../models/imenuitem';

@Component({
  selector: 'app-edit-modal',
  imports: [MenuForm],
  templateUrl: './edit-modal.html'
})
export class EditModal {
  activeModal = inject(NgbActiveModal);
  private menu = inject(MenuService);

  item = signal<IMenuItem | null>(null);

  async update(body: Partial<IMenuItem>) {
    const one = this.item();
    if (!one) return;
    try {
      await this.menu.update(one, body);
      toast.success('menu item is updated successfully');
      this.activeModal.close(true);
    } catch (error) {
      toast.error('could not update this item');
    }
  }
}
