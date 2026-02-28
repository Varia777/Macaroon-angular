import {Directive, ElementRef, HostListener, Input} from '@angular/core';

@Directive({
  selector: '[buttonEffects]'
})
export class ButtonEffectsDirective {
  @Input() buttonDefaultColor: string = 'linear-gradient(0deg, rgb(113,8,30) 0%, rgb(215,72,92) 100%)';
  @Input() buttonHoverShadow: string = '0 5px 9px 1px rgba(130, 19, 40, 0.5)';

  constructor(private el: ElementRef) {
    this.el.nativeElement.style.background = this.buttonDefaultColor;
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.el.nativeElement.style.boxShadow = this.buttonHoverShadow;
  }

  @HostListener('mouseleave')  // убираем эффект
  onMouseLeave() {
    this.el.nativeElement.style.boxShadow = 'none';
  }

}
