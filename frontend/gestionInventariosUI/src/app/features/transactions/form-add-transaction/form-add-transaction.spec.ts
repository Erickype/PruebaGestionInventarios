import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAddTransaction } from './form-add-transaction';

describe('FormAddTransaction', () => {
  let component: FormAddTransaction;
  let fixture: ComponentFixture<FormAddTransaction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormAddTransaction]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormAddTransaction);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
