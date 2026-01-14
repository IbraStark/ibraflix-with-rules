import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-error-state',
  imports: [ButtonComponent],
  template: `
    <div class="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div class="text-6xl mb-4">⚠️</div>
      <h3 class="text-2xl font-bold mb-2">{{ title() }}</h3>
      <p class="text-gray-400 max-w-md mb-6">{{ message() }}</p>
      @if (showRetry()) {
        <app-button (onClick)="onRetry.emit()">Try Again</app-button>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorStateComponent {
  title = input<string>('Something went wrong');
  message = input<string>('An error occurred while loading the content.');
  showRetry = input<boolean>(true);
  onRetry = output<void>();
}
