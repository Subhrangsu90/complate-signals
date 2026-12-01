import { computed, Service, Signal, signal, WritableSignal } from '@angular/core';

@Service()
export class DoubleCounterState {
  count: WritableSignal<number> = signal(0); // Public writable state

  doubleCount: Signal<number> = computed(() => this.count() * 2); // Public computed signal that depends on the count signal

  // Public methods to update the state
  increment() {
    this.count.update((current) => current + 1);
  }

  decrement() {
    this.count.update((current) => current - 1);
  }
}
