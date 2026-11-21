import { Component, inject } from '@angular/core';
import { CounterState } from './counter-state';

@Component({
  imports: [],
  selector: 'app-awesome-counter',
  styleUrl: './awesome-counter.scss',
  templateUrl: './awesome-counter.html',
})
export class AwesomeCounter {
  // Inject the CounterState service to access the counter state and methods
  private state = inject(CounterState);

  count = this.state.count; // Expose the read-only count signal to the template but not modifiable from outside the component

  increment() {
    this.state.increment();
  }

  decrement() {
    this.state.decrement();
  }
}
