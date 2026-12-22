import { Component, Input } from '@angular/core';
import { PhotographyService } from '../../data/site-data';
import { RevealDirective } from '../directives/reveal.directive';

@Component({
  selector: 'app-services-list',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './services-list.html',
  styleUrl: './services-list.scss',
})
export class ServicesList {
  @Input({ required: true }) services: PhotographyService[] = [];
}
