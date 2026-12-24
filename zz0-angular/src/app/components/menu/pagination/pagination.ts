import { Component, inject } from '@angular/core';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
import { MenuService } from '../../../services/menu-service';

@Component({
  selector: 'app-pagination',
  imports: [NgbPagination],
  templateUrl: './pagination.html'
})
export class Pagination {
  menu = inject(MenuService);
}
