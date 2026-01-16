import { Component, inject } from '@angular/core';
import { CounterStore } from '../../state/counter.store';

/**
 * Decrement button component - subtracts 1 from counter
 * Agnostic: MFE provides its own button styling
 */
@Component({
  selector: 'sc-counter-decrement',
  standalone: true,
  template: `<button type="button" (click)="store.decrement()"><ng-content>-</ng-content></button>`
})
export class CounterDecrementComponent {
  protected readonly store = inject(CounterStore);
}
