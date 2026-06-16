import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Qualquer } from './qualquer';

describe('Qualquer', () => {
  let component: Qualquer;
  let fixture: ComponentFixture<Qualquer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Qualquer],
    }).compileComponents();

    fixture = TestBed.createComponent(Qualquer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
