import { Component, computed, signal } from '@angular/core';
import {
  BRAND_INFO,
  FEATURED_STORIES,
  PHOTOGRAPHY_SERVICES,
  PORTFOLIO_FRAMES,
  PortfolioFrame,
  SITE_MEDIA,
  WHATSAPP_URL,
  WeddingStory,
} from '../../data/site-data';
import { ContactCta } from '../../shared/contact-cta/contact-cta';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { Lightbox } from '../../shared/lightbox/lightbox';
import { PortfolioGrid } from '../../shared/portfolio-grid/portfolio-grid';
import { SectionHeading } from '../../shared/section-heading/section-heading';
import { ServicesList } from '../../shared/services-list/services-list';
import { StoryCard } from '../../shared/story-card/story-card';

@Component({
  imports: [RevealDirective, SectionHeading, StoryCard, ServicesList, PortfolioGrid, ContactCta, Lightbox],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  readonly brand = BRAND_INFO;
  readonly media = SITE_MEDIA;
  readonly stories = FEATURED_STORIES;
  readonly services = PHOTOGRAPHY_SERVICES;
  readonly portfolio = PORTFOLIO_FRAMES;
  readonly whatsappUrl = WHATSAPP_URL;

  readonly activeStory = signal<WeddingStory | null>(null);
  readonly activePortfolioIndex = signal<number | null>(null);

  readonly activePortfolioFrame = computed<PortfolioFrame | null>(() => {
    const idx = this.activePortfolioIndex();
    return idx === null ? null : this.portfolio[idx] ?? null;
  });

  readonly portfolioCounter = computed(() => {
    const idx = this.activePortfolioIndex();
    if (idx === null) {
      return '';
    }
    const current = String(idx + 1).padStart(2, '0');
    const total = String(this.portfolio.length).padStart(2, '0');
    return `${current} / ${total}`;
  });

  openStory(story: WeddingStory): void {
    this.activePortfolioIndex.set(null);
    this.activeStory.set(story);
  }

  openPortfolio(index: number): void {
    this.activeStory.set(null);
    this.activePortfolioIndex.set(index);
  }

  closeLightbox(): void {
    this.activeStory.set(null);
    this.activePortfolioIndex.set(null);
  }

  showPreviousFrame(): void {
    const idx = this.activePortfolioIndex();
    if (idx === null) {
      return;
    }
    this.activePortfolioIndex.set((idx - 1 + this.portfolio.length) % this.portfolio.length);
  }

  showNextFrame(): void {
    const idx = this.activePortfolioIndex();
    if (idx === null) {
      return;
    }
    this.activePortfolioIndex.set((idx + 1) % this.portfolio.length);
  }
}
