import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Retirar } from './retirar';

describe('Retirar', () => {
  let component: Retirar;
  let fixture: ComponentFixture<Retirar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Retirar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Retirar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
