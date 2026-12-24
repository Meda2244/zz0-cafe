import { Component, computed, inject } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MenuService } from '../../../services/menu-service';
import { AddModal } from '../../../components/admin/menu/add-modal/add-modal';
import { EditModal } from '../../../components/admin/menu/edit-modal/edit-modal';
import { DeleteModal } from '../../../components/admin/menu/delete-modal/delete-modal';
import { IMenuItem } from '../../../models/imenuitem';

@Component({
  selector: 'app-manage-menu',
  imports: [],
  templateUrl: './manage-menu.html'
})
export class ManageMenu {
  menu = inject(MenuService);
  private modal = inject(NgbModal);

  list = computed(() => this.menu.items());

  ngOnInit() {
    this.menu.load();
  }

  openAdd() {
    this.modal.open(AddModal).result.then(() => this.menu.load()).catch(() => {});
  }

  openEdit(item: IMenuItem) {
    const ref = this.modal.open(EditModal);
    ref.componentInstance.item.set(item);
    ref.result.then(() => this.menu.load()).catch(() => {});
  }

  openDelete(item: IMenuItem) {
    const ref = this.modal.open(DeleteModal);
    ref.componentInstance.item.set(item);
    ref.result.then(() => this.menu.load()).catch(() => {});
  }
}
