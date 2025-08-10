import { Directive, ElementRef, Input } from '@angular/core';
import { ConfirmService } from './confirm.service';

@Directive({
  selector: '[confirmPopup]',
  standalone: true
})
export class ConfirmPopupDirective {
  @Input('confirmPopup') conf: { message?: string; accept?: () => void; reject?: () => void; key?: string };

  constructor(private el: ElementRef, private cs: ConfirmService) {
    el.nativeElement.addEventListener('click', (e: Event) => {
      this.cs.popup(el.nativeElement, this.conf || {});
      e.stopPropagation();
    });
  }
}
