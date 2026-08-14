import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Teens } from './teens';

describe('Teens', () => {
  let component: Teens;
  let fixture: ComponentFixture<Teens>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Teens],
    }).compileComponents();

    fixture = TestBed.createComponent(Teens);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
