import { Component, inject } from '@angular/core';
import { CounterStore } from '../../state/counter.store';

/**
 * Minimal display component - shows current counter value
 * Agnostic: No styles, no layout - each MFE styles it
 */
@Component({
  selector: 'sc-counter-display',
  standalone: true,
  template: `<span>{{ store.counter() }}</span>`
})
export class CounterDisplayComponent {
  protected readonly store = inject(CounterStore);
}
