import { Component, Input } from '@angular/core';
import { BRAND_INFO, WHATSAPP_URL } from '../../data/site-data';
import { RevealDirective } from '../directives/reveal.directive';

@Component({
  selector: 'app-contact-cta',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './contact-cta.html',
  styleUrl: './contact-cta.scss',
})
export class ContactCta {
  @Input() sectionId = 'contact';
  @Input() headingId = 'contact-heading';
  @Input() eyebrow = 'Reserve Your Celebration';
  @Input() title = "Let's create something";
  @Input() accent = 'unforgettable.';
  @Input() copy =
    'We take on a limited number of weddings each season to give every couple our complete creative attention. Tell us about your dates, venue, and vision.';

  readonly brand = BRAND_INFO;
  readonly whatsappUrl = WHATSAPP_URL;
}
