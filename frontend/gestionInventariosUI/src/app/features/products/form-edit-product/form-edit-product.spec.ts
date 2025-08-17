import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormEditProduct } from './form-edit-product';

describe('FormEditProduct', () => {
  let component: FormEditProduct;
  let fixture: ComponentFixture<FormEditProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormEditProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormEditProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
