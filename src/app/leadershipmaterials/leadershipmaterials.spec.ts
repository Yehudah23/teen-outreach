import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Leadershipmaterials } from './leadershipmaterials';

describe('Leadershipmaterials', () => {
  let component: Leadershipmaterials;
  let fixture: ComponentFixture<Leadershipmaterials>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Leadershipmaterials],
    }).compileComponents();

    fixture = TestBed.createComponent(Leadershipmaterials);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
