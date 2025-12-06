import { Component } from '@angular/core';
import { Prodects } from '../prodects/prodects';
import { FormsModule } from '@angular/forms';
import { Iprodects } from '../../models/iprodects';

@Component({
  selector: 'app-parent',
  imports: [Prodects, FormsModule],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {
  FilterByNameinparent: string = '';

  prdListAarr: Iprodects[] = [];
  addToCartInParent(prd: Iprodects) {
    let obj = this.prdListAarr.find((prdoBJ) => prdoBJ.id == prd.id);
    if (obj) {
      obj.productQuantity += 1;
    } else {
      this.prdListAarr.push({ ...prd, productQuantity: 1 });
    }
    console.log(this.prdListAarr);
  }
}
