import { Component, inject, ChangeDetectionStrategy, computed } from '@angular/core';
import { RouterLink } from '@angular/router';

import { WatchlistService } from '@shared/services/watchlist.service';
import { HeaderComponent } from '@shared/components/layout/header/header.component';
import { FooterComponent } from '@shared/components/layout/footer/footer.component';
import { ButtonComponent } from '@shared/components/button/button.component';

@Component({
  selector: 'app-profile',
  imports: [HeaderComponent, FooterComponent, ButtonComponent, RouterLink],
  template: `
    <app-header />
    <div class="pt-16 min-h-screen bg-netflix-black">
      <div class="container mx-auto px-4 py-16">
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-12">
            <h1 class="text-5xl font-bold text-netflix-red mb-4">Ibraflix</h1>
            <p class="text-xl text-gray-400">Your personal streaming platform</p>
          </div>
          <div class="bg-netflix-dark rounded-lg p-8 mb-8">
            <h2 class="text-2xl font-bold mb-4">Watchlist</h2>
            <p class="text-gray-400 mb-4">
              You have {{ watchlistCount() }} item(s) in your watchlist.
            </p>
            <a routerLink="/watchlist" class="inline-block">
              <app-button variant="primary">View Watchlist</app-button>
            </a>
          </div>
          <div class="bg-netflix-dark rounded-lg p-8 mb-8">
            <h2 class="text-2xl font-bold mb-4">About</h2>
            <p class="text-gray-400 mb-4">
              Ibraflix is a Netflix clone application built with Angular and powered by TMDb API.
            </p>
            <p class="text-gray-400">
              This application demonstrates modern web development practices including Clean Architecture,
              reactive programming, and responsive design.
            </p>
          </div>
          <div class="bg-netflix-dark rounded-lg p-8">
            <h2 class="text-2xl font-bold mb-4">Application Information</h2>
            <ul class="space-y-2 text-gray-400">
              <li>Version: 1.0.0</li>
              <li>Framework: Angular 21</li>
              <li>API: TMDb (The Movie Database)</li>
              <li>Styling: Tailwind CSS</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <app-footer />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ProfileComponent {
  private watchlistService = inject(WatchlistService);
  watchlistCount = computed(() => this.watchlistService.getWatchlist()().length);
}
