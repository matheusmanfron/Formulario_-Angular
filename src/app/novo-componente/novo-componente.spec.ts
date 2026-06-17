import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NovoComponente } from './novo-componente';

describe('NovoComponente', () => {
  let component: NovoComponente;
  let fixture: ComponentFixture<NovoComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NovoComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(NovoComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
