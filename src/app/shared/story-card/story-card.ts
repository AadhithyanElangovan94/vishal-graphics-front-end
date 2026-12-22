import { Component, EventEmitter, Input, Output } from '@angular/core';
import { WeddingStory } from '../../data/site-data';

@Component({
  selector: 'app-story-card',
  standalone: true,
  imports: [],
  templateUrl: './story-card.html',
  styleUrl: './story-card.scss',
})
export class StoryCard {
  @Input({ required: true }) story!: WeddingStory;
  @Input() variant: 'featured' | 'standard' = 'standard';
  @Output() selectStory = new EventEmitter<WeddingStory>();

  onOpen(): void {
    this.selectStory.emit(this.story);
  }
}
