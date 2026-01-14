import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { CastEntity } from '@features/movies/core/entities/cast.entity';
import { getProfileImageUrl } from '@shared/utils/image.utils';

@Component({
  selector: 'app-cast-list',
  imports: [],
  template: `
    <div class="mb-8">
      <h2 class="text-2xl font-bold mb-4">Cast</h2>
      <div class="flex gap-4 overflow-x-auto scrollbar-hide pb-4">
        @for (actor of cast(); track actor.id) {
          <div class="flex-shrink-0 w-32 text-center">
            <div class="w-32 h-32 rounded-full overflow-hidden bg-netflix-gray mb-2 mx-auto">
              @if (actor.profilePath) {
                <img
                  [src]="getProfileImageUrl(actor.profilePath)"
                  [alt]="actor.name"
                  class="w-full h-full object-cover"
                  loading="lazy"
                />
              } @else {
                <div class="w-full h-full flex items-center justify-center text-gray-500 text-xs">
                  No Photo
                </div>
              }
            </div>
            <p class="text-sm font-semibold truncate">{{ actor.name }}</p>
            <p class="text-xs text-gray-400 truncate">{{ actor.character }}</p>
          </div>
        }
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
export class CastListComponent {
  cast = input.required<CastEntity[]>();

  getProfileImageUrl(path: string | null): string {
    return getProfileImageUrl(path, 'w185');
  }
}
