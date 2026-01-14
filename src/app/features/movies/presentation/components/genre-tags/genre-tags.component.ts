import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { GenreEntity } from '@features/movies/core/entities/genre.entity';

@Component({
  selector: 'app-genre-tags',
  imports: [],
  template: `
    <div class="flex flex-wrap gap-2">
      @for (genre of genres(); track genre.id) {
        <span class="px-3 py-1 bg-netflix-gray rounded-full text-sm">{{ genre.name }}</span>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GenreTagsComponent {
  genres = input.required<GenreEntity[]>();
}
