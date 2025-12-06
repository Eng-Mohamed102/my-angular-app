import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsWithApi } from '../../services/products-with-api';
import { Iprodects } from '../../models/iprodects';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
currentId: number = 0;
  propObjProduct!: Iprodects;

  constructor(
    private active: ActivatedRoute,
    private prdService: ProductsWithApi,
    private cdn: ChangeDetectorRef
  ) {
    this.active.params.subscribe((data) => {
      this.currentId = data['idFromDB'];
      console.log(this.currentId);

      this.prdService.getProductById(this.currentId).subscribe((data) => {
        console.log(data);
        this.propObjProduct = data;
        this.cdn.detectChanges();
      });
    });
  }
}
