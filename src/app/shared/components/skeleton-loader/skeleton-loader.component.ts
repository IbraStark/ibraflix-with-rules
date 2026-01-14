import { Component, input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-skeleton-loader',
  imports: [],
  template: `
    <div [class]="classes()" class="animate-pulse bg-netflix-gray rounded"></div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonLoaderComponent {
  width = input<string>('100%');
  height = input<string>('100%');
  rounded = input<boolean>(true);

  classes = () => {
    return `${this.rounded() ? 'rounded' : ''}`;
  };
}
