import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Careerguide } from './careerguide';

describe('Careerguide', () => {
  let component: Careerguide;
  let fixture: ComponentFixture<Careerguide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Careerguide],
    }).compileComponents();

    fixture = TestBed.createComponent(Careerguide);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
