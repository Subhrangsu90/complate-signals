import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WritableSignals } from './writable-signals';

describe('WritableSignals', () => {
  let component: WritableSignals;
  let fixture: ComponentFixture<WritableSignals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WritableSignals],
    }).compileComponents();

    fixture = TestBed.createComponent(WritableSignals);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
