import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { VideoEntity } from '@features/movies/core/entities/video.entity';

@Component({
  selector: 'app-video-player',
  imports: [],
  template: `
    @if (video()) {
      <div class="mb-8">
        <h2 class="text-2xl font-bold mb-4">Trailer</h2>
        <div class="aspect-video bg-netflix-gray rounded-lg overflow-hidden">
          <iframe
            [src]="getVideoUrl()"
            class="w-full h-full"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VideoPlayerComponent {
  video = input<VideoEntity | null>(null);

  getVideoUrl(): string {
    const video = this.video();
    if (!video || video.site !== 'YouTube') return '';
    return `https://www.youtube.com/embed/${video.key}`;
  }
}
