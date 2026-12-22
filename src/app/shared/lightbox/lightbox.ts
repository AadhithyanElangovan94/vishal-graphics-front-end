import {
  Component,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PortfolioFrame, WHATSAPP_URL, WeddingStory } from '../../data/site-data';

@Component({
  selector: 'app-lightbox',
  standalone: true,
  imports: [],
  templateUrl: './lightbox.html',
  styleUrl: './lightbox.scss',
})
export class Lightbox implements OnChanges, OnDestroy {
  @Input() story: WeddingStory | null = null;
  @Input() portfolioFrame: PortfolioFrame | null = null;
  @Input() canNavigate = false;
  @Input() positionLabel = '';

  @Output() closed = new EventEmitter<void>();
  @Output() previous = new EventEmitter<void>();
  @Output() next = new EventEmitter<void>();

  readonly whatsappUrl = WHATSAPP_URL;

  private readonly platformId = inject(PLATFORM_ID);
  private lastFocusedElement: HTMLElement | null = null;

  get isOpen(): boolean {
    return Boolean(this.story || this.portfolioFrame);
  }

  ngOnChanges(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (this.isOpen) {
      if (!this.lastFocusedElement && document.activeElement instanceof HTMLElement) {
        this.lastFocusedElement = document.activeElement;
      }
      document.body.style.overflow = 'hidden';
    } else {
      this.restoreBody();
    }
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.restoreBody();
    }
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.isOpen) {
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
    } else if (this.canNavigate && event.key === 'ArrowLeft') {
      event.preventDefault();
      this.previous.emit();
    } else if (this.canNavigate && event.key === 'ArrowRight') {
      event.preventDefault();
      this.next.emit();
    }
  }

  close(): void {
    this.closed.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  private restoreBody(): void {
    document.body.style.overflow = '';
    if (this.lastFocusedElement) {
      this.lastFocusedElement.focus();
      this.lastFocusedElement = null;
    }
  }
}
