import { Injectable, signal, computed } from '@angular/core';

/**
 * Reactive counter store using Angular Signals
 * Singleton per DI scope - each MFE gets its own instance
 */
@Injectable({ providedIn: 'root' })
export class CounterStore {
  private readonly _counter = signal<number>(0);

  /** Current counter value as readonly signal */
  readonly counter = this._counter.asReadonly();

  /** Computed: whether counter is positive */
  readonly isPositive = computed(() => this._counter() > 0);

  /** Computed: whether counter is negative */
  readonly isNegative = computed(() => this._counter() < 0);

  /** Increments the counter by 1 */
  increment(): void {
    this._counter.update(value => value + 1);
  }

  /** Decrements the counter by 1 */
  decrement(): void {
    this._counter.update(value => value - 1);
  }

  /** Returns the current counter value */
  getValue(): number {
    return this._counter();
  }

  /** Resets the counter to 0 */
  reset(): void {
    this._counter.set(0);
  }

  /** Sets the counter to a specific value */
  setValue(value: number): void {
    this._counter.set(value);
  }
}
