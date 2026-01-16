import { Component, inject, output } from '@angular/core';
import { CounterStore } from '../../state/counter.store';

/**
 * Result button component - emits current value
 * Agnostic: MFE decides what to do with the result (alert, log, etc.)
 */
@Component({
  selector: 'sc-counter-result',
  standalone: true,
  template: `<button type="button" (click)="onShowResult()"><ng-content>Ver resultado</ng-content></button>`
})
export class CounterResultComponent {
  protected readonly store = inject(CounterStore);

  /** Emits current counter value when button is clicked */
  readonly resultRequested = output<number>();

  onShowResult(): void {
    this.resultRequested.emit(this.store.getValue());
  }
}
