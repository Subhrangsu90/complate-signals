import { Component } from '@angular/core';
import { AwesomeDoubleCounter } from './awesome-double-counter/awesome-double-counter';

@Component({
  imports: [AwesomeDoubleCounter],
  selector: 'app-computed-signals',
  styleUrl: './computed-signals.scss',
  templateUrl: './computed-signals.html',
})
export class ComputedSignals {}
