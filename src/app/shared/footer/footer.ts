import { Component } from '@angular/core';
import { BRAND_INFO, NAV_ITEMS, SOCIAL_LINKS } from '../../data/site-data';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  readonly brand = BRAND_INFO;
  readonly navItems = NAV_ITEMS;
  readonly socialLinks = SOCIAL_LINKS;
  readonly currentYear = new Date().getFullYear();
}
