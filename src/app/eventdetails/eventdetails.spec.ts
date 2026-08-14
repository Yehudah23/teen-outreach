import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { Eventdetails } from './eventdetails';

describe('Eventdetails', () => {
  let component: Eventdetails;
  let fixture: ComponentFixture<Eventdetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Eventdetails],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => 'bible-bootcamp',
              },
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Eventdetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load the selected event from the route id', () => {
    component.ngOnInit();

    expect(component.event?.id).toBe('bible-bootcamp');
    expect(component.event?.title).toContain('Bible Winter Bootcamp');
  });
});
