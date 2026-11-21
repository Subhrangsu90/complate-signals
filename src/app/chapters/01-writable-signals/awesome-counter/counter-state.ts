import { Service, signal } from '@angular/core';

@Service()
export class CounterState {
  // Private writable state
  private readonly _count = signal(0);

  // Public read-only state
  readonly count = this._count.asReadonly();

  // Public methods to update the state
  increment() {
    this._count.update((current) => current + 1);
  }

  decrement() {
    this._count.update((current) => current - 1);
  }
}
