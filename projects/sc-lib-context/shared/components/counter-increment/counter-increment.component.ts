import { Component, inject } from '@angular/core';
import { CounterStore } from '../../state/counter.store';

/**
 * Increment button component - adds 1 to counter
 * Agnostic: MFE provides its own button styling
 */
@Component({
  selector: 'sc-counter-increment',
  standalone: true,
  template: `<button type="button" (click)="store.increment()"><ng-content>+</ng-content></button>`
})
export class CounterIncrementComponent {
  protected readonly store = inject(CounterStore);
}
