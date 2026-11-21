import { Component, signal } from '@angular/core';
import { AwesomeCounter } from './awesome-counter/awesome-counter';

@Component({
  imports: [AwesomeCounter],
  selector: 'app-writable-signals',
  styleUrl: './writable-signals.scss',
  templateUrl: './writable-signals.html',
})
export class WritableSignals {
  protected readonly writableSignal = `const count = signal(0);

// Signals are getter functions - calling them reads their value.
console.log('The count is: ' + count());`;

  ngOnInit() {
    // Signals are getter functions - calling them reads their value.
    const count = signal(0);

    console.log('The count is: ' + count());

    // Signals are setter functions - calling them updates their value.
    count.set(3);
    console.log('The count is: ' + count());

    // Signals can also be updated using an updater function.
    count.update((current) => current + 1);
    console.log('The count is: ' + count());
  }
}
