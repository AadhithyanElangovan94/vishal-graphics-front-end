import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PortfolioFrame } from '../../data/site-data';
import { RevealDirective } from '../directives/reveal.directive';

@Component({
  selector: 'app-portfolio-grid',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './portfolio-grid.html',
  styleUrl: './portfolio-grid.scss',
})
export class PortfolioGrid {
  @Input({ required: true }) frames: PortfolioFrame[] = [];
  @Output() selectFrame = new EventEmitter<number>();

  onSelect(index: number): void {
    this.selectFrame.emit(index);
  }
}
