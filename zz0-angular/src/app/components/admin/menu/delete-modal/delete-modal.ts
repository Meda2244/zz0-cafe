import { Component, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { toast } from 'ngx-sonner';
import { MenuService } from '../../../../services/menu-service';
import { IMenuItem } from '../../../../models/imenuitem';

@Component({
  selector: 'app-delete-modal',
  imports: [],
  templateUrl: './delete-modal.html'
})
export class DeleteModal {
  activeModal = inject(NgbActiveModal);
  private menu = inject(MenuService);

  item = signal<IMenuItem | null>(null);

  async remove() {
    const one = this.item();
    if (!one) return;
    try {
      await this.menu.remove(one);
      toast.success('menu item is deleted successfully');
      this.activeModal.close(true);
    } catch (error) {
      toast.error('could not delete this item');
    }
  }
}
