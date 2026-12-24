import { Component, inject } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { toast } from 'ngx-sonner';
import { MenuForm } from '../menu-form/menu-form';
import { MenuService } from '../../../../services/menu-service';
import { IMenuItem } from '../../../../models/imenuitem';

@Component({
  selector: 'app-add-modal',
  imports: [MenuForm],
  templateUrl: './add-modal.html'
})
export class AddModal {
  activeModal = inject(NgbActiveModal);
  private menu = inject(MenuService);

  async add(body: Partial<IMenuItem>) {
    try {
      const item = await this.menu.create(body);
      toast.success('menu item is created successfully');
      this.activeModal.close(item);
    } catch (error) {
      toast.error('could not add this item');
    }
  }
}
