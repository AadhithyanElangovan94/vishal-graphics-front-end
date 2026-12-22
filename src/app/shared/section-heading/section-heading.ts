import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  imports: [],
  templateUrl: './section-heading.html',
  styleUrl: './section-heading.scss',
})
export class SectionHeading {
  @Input({ required: true }) eyebrow = '';
  @Input({ required: true }) title = '';
  @Input() accent = '';
  @Input() meta = '';
  @Input() description = '';
  @Input() light = false;
  @Input() headingId = '';
}
