import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/80 to-transparent">
      <nav class="container mx-auto px-4 py-4 flex items-center justify-between">
        <a routerLink="/" class="text-2xl font-bold text-netflix-red">Ibraflix</a>
        <div class="flex items-center gap-6">
          <a routerLink="/" routerLinkActive="font-bold" [routerLinkActiveOptions]="{exact: true}" class="hover:text-gray-300 transition-colors">Home</a>
          <a routerLink="/browse" routerLinkActive="font-bold" class="hover:text-gray-300 transition-colors">Browse</a>
          <a routerLink="/search" routerLinkActive="font-bold" class="hover:text-gray-300 transition-colors">Search</a>
          <a routerLink="/watchlist" routerLinkActive="font-bold" class="hover:text-gray-300 transition-colors">My List</a>
          <a routerLink="/profile" routerLinkActive="font-bold" class="hover:text-gray-300 transition-colors">Profile</a>
        </div>
      </nav>
    </header>
  `,
  styles: [`
    :host {
      display: block;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {}
