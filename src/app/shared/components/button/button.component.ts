import { Component, input, output } from '@angular/core';
import { ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  template: `
    <button
      [type]="type()"
      [class]="buttonClasses()"
      [disabled]="disabled()"
      (click)="onClick.emit()"
    >
      @if (loading()) {
        <span class="inline-block animate-spin mr-2">⟳</span>
      }
      <ng-content />
    </button>
  `,
  styles: [`
    :host {
      display: inline-block;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  type = input<'button' | 'submit' | 'reset'>('button');
  variant = input<'primary' | 'secondary' | 'outline'>('primary');
  size = input<'sm' | 'md' | 'lg'>('md');
  disabled = input(false);
  loading = input(false);
  onClick = output<void>();

  buttonClasses = () => {
    const base = 'inline-flex items-center justify-center font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
    const variants = {
      primary: 'bg-netflix-red text-white hover:bg-red-700 focus:ring-netflix-red',
      secondary: 'bg-netflix-gray text-white hover:bg-gray-600 focus:ring-netflix-gray',
      outline: 'border-2 border-white text-white hover:bg-white hover:text-black focus:ring-white',
    };
    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
    };
    return `${base} ${variants[this.variant()]} ${sizes[this.size()]} ${this.disabled() ? 'opacity-50 cursor-not-allowed' : ''}`;
  };
}
