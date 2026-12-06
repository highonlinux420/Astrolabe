import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appRatingColor]',
  standalone: true,
})
export class RatingColorDirective implements OnChanges {
  @Input() appRatingColor = 0;

  constructor(
    private el: ElementRef<HTMLElement>,
    private renderer: Renderer2
  ) {}

  ngOnChanges(): void {
    const score = this.appRatingColor;
    let color = '#786254';
    if (score >= 4.5) {
      color = '#2f7d5b';
    } else if (score >= 3.5) {
      color = '#b58428';
    } else if (score > 0) {
      color = '#b91c1c';
    }
    this.renderer.setStyle(this.el.nativeElement, 'color', color);
  }
}
