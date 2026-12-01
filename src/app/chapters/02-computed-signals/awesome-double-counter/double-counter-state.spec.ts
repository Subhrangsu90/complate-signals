import { TestBed } from '@angular/core/testing';
import { DoubleCounterState } from './double-counter-state';

describe('DoubleCounterState', () => {
  let service: DoubleCounterState;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DoubleCounterState);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
