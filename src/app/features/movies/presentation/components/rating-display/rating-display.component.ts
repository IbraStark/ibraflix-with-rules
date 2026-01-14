import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { formatRating, getRatingColor } from '@shared/utils/rating.utils';

@Component({
  selector: 'app-rating-display',
  imports: [],
  template: `
    <div class="inline-flex items-center gap-2">
      <span [class]="getRatingColor(rating())" class="text-2xl">⭐</span>
      <span [class]="getRatingColor(rating())" class="font-semibold text-lg">
        {{ formatRating(rating()) }}
      </span>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RatingDisplayComponent {
  rating = input.required<number>();

  formatRating(rating: number): string {
    return formatRating(rating);
  }

  getRatingColor(rating: number): string {
    return getRatingColor(rating);
  }
}
