import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Testhome } from './testhome';

describe('Testhome', () => {
  let component: Testhome;
  let fixture: ComponentFixture<Testhome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Testhome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Testhome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
