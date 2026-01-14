import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { MovieEntity } from '@features/movies/core/entities/movie.entity';
import { TvShowEntity } from '@features/movies/core/entities/tv-show.entity';
import { ContentType } from '@features/movies/core/entities/content.entity';
import { ContentCardComponent } from '../content-card/content-card.component';

@Component({
  selector: 'app-content-grid',
  imports: [ContentCardComponent],
  template: `
    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 px-4">
      @for (item of items(); track item.id) {
        <app-content-card
          [content]="item"
          [contentType]="contentType()"
          [showWatchlistButton]="true"
        />
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentGridComponent {
  items = input.required<(MovieEntity | TvShowEntity)[]>();
  contentType = input<ContentType>('movie');
}
