import { Component, inject } from '@angular/core';
import { DoubleCounterState } from './double-counter-state';

@Component({
  imports: [],
  selector: 'app-awesome-double-counter',
  styleUrl: './awesome-double-counter.scss',
  templateUrl: './awesome-double-counter.html',
})
export class AwesomeDoubleCounter {
  private state = inject(DoubleCounterState);

  // Expose the read-only count and doubleCount signals to the template but not modifiable from outside the component
  count = this.state.count;
  doubleCount = this.state.doubleCount;

  // Public methods to update the state
  increment() {
    this.state.increment();
  }

  decrement() {
    this.state.decrement();
  }
}
