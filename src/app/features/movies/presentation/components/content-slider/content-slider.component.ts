import { Component, input, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { MovieEntity } from '@features/movies/core/entities/movie.entity';
import { TvShowEntity } from '@features/movies/core/entities/tv-show.entity';
import { ContentType } from '@features/movies/core/entities/content.entity';
import { ContentCardComponent } from '../content-card/content-card.component';

@Component({
  selector: 'app-content-slider',
  imports: [ContentCardComponent],
  template: `
    <div class="mb-8">
      <h2 class="text-2xl font-bold mb-4 px-4">{{ title() }}</h2>
      <div class="relative">
        <div class="overflow-x-auto scrollbar-hide px-4" #slider>
          <div class="flex gap-4" style="width: max-content;">
            @for (item of items(); track item.id) {
              <div class="flex-shrink-0 w-48">
                <app-content-card
                  [content]="item"
                  [contentType]="contentType()"
                  [showWatchlistButton]="true"
                />
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .scrollbar-hide {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
    .scrollbar-hide::-webkit-scrollbar {
      display: none;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentSliderComponent {
  title = input.required<string>();
  items = input.required<(MovieEntity | TvShowEntity)[]>();
  contentType = input<ContentType>('movie');
}
