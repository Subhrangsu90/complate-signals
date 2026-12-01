import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AwesomeDoubleCounter } from './awesome-double-counter';

describe('AwesomeDoubleCounter', () => {
  let component: AwesomeDoubleCounter;
  let fixture: ComponentFixture<AwesomeDoubleCounter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AwesomeDoubleCounter],
    }).compileComponents();

    fixture = TestBed.createComponent(AwesomeDoubleCounter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
