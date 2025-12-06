import { Directive, ElementRef, HostListener, Input, OnChanges, OnInit } from '@angular/core';

@Directive({
  selector: '[appProductCard]',
})
export class ProductCard implements OnChanges {

  // @Input() cardColor: string = '#1e293b';

  constructor(public elem: ElementRef) {

    // this.elem.nativeElement.style.borderRadius = '12px';
    // this.elem.nativeElement.style.padding = '10px';
    // this.elem.nativeElement.style.margin = '10px';

    // this.elem.nativeElement.style.boxShadow =
    //   '0 2px 8px rgba(0, 0, 0, 0.1)';

    // this.elem.nativeElement.style.transition = 'all 0.25s ease';
  }

  // ngOnInit(): void {
  //   this.elem.nativeElement.style.backgroundColor = this.cardColor;
  // }

  ngOnChanges(): void {
    // this.elem.nativeElement.style.backgroundColor = this.cardColor;
  }

  // @HostListener('mouseover') onMouseOver() {
  //   this.elem.nativeElement.style.backgroundColor = '#b41313ff';
  //   this.elem.nativeElement.style.transform = 'translateY(-3px)';
  //   this.elem.nativeElement.style.boxShadow =
  //     '0 4px 16px rgba(0, 0, 0, 0.15)';
  // }

  // @HostListener('mouseout') onMouseOut() {
  //   // this.elem.nativeElement.style.backgroundColor = this.cardColor;
  //   this.elem.nativeElement.style.transform = 'translateY(0)';
  //   this.elem.nativeElement.style.boxShadow =
  //     '0 2px 8px rgba(0, 0, 0, 0.1)';
  // }
}
