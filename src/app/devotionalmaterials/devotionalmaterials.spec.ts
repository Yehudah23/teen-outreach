import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Devotionalmaterials } from './devotionalmaterials';

describe('Devotionalmaterials', () => {
  let component: Devotionalmaterials;
  let fixture: ComponentFixture<Devotionalmaterials>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Devotionalmaterials],
    }).compileComponents();

    fixture = TestBed.createComponent(Devotionalmaterials);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
