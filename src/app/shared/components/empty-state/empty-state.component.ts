import { Component, input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  imports: [],
  template: `
    <div class="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div class="text-6xl mb-4">📭</div>
      <h3 class="text-2xl font-bold mb-2">{{ title() }}</h3>
      <p class="text-gray-400 max-w-md">{{ message() }}</p>
      <ng-content />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmptyStateComponent {
  title = input<string>('No items found');
  message = input<string>('There are no items to display.');
}
