import { Component, input } from '@angular/core';
import { IMenuItem } from '../../models/imenuitem';
import { productImage } from '../../utils/product-media';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html'
})
export class Card {
  item = input<IMenuItem>();

  img() {
    return productImage(this.item());
  }
}
