import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditeProduct } from './edite-product';

describe('EditeProduct', () => {
  let component: EditeProduct;
  let fixture: ComponentFixture<EditeProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditeProduct],
    }).compileComponents();

    fixture = TestBed.createComponent(EditeProduct);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
