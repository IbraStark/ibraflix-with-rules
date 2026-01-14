import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  template: `
    <footer class="bg-netflix-black py-8 mt-16">
      <div class="container mx-auto px-4">
        <div class="text-center">
          <h3 class="text-xl font-bold text-netflix-red mb-4">Ibraflix</h3>
          <p class="text-gray-400 text-sm">Powered by TMDb API</p>
          <p class="text-gray-500 text-xs mt-2">© 2024 Ibraflix. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {}
