import { Component, inject } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { DynamicDialogRef, DialogService } from 'primeng/dynamicdialog';
import { ProductsService } from '../../../core/services/products';
import { ProductCreateDto } from '../../../core/models/products';

import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-form-add-product',
  imports: [ReactiveFormsModule, InputTextModule, ButtonModule, MessageModule, InputNumberModule,
    ButtonModule, ToastModule
  ],
  templateUrl: './form-add-product.html',
  styleUrl: './form-add-product.css',
  providers: [DialogService, ProductsService, MessageService]
})
export class FormAddProduct {
  form: FormGroup

  formSubmitted = false;

  constructor(private fb: FormBuilder, private ref: DynamicDialogRef,
    private productsService: ProductsService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      category: ['', Validators.required],
      imageURL: ['', [
        Validators.required
      ]],
      price: [1, [Validators.required, Validators.min(1)]],
      stock: [1, [Validators.required, Validators.min(1)]],
    })
  }

  onSubmit() {
    this.formSubmitted = true;
    if (this.form.valid) {
      const product: ProductCreateDto = {
        name: this.form.value.name,
        category: this.form.value.category,
        price: this.form.value.price,
        stock: this.form.value.stock,
        description: this.form.value.description,
        imageUrl: this.form.value.imageURL
      }

      this.productsService.createProduct(product).subscribe({
        next: res => {
          this.formSubmitted = false;
          this.ref.close(res)
        },
        error: err => {
          const errMsg = err?.error?.message || err?.message || 'Error desconocido';
          this.messageService.add({ severity: 'error', summary: 'Error', detail: errMsg });
          this.form.reset();
          this.formSubmitted = false;
        },
      })
    }
  }

  isInvalid(controlName: string) {
    const control = this.form.get(controlName);
    return control?.invalid && (control.touched || this.formSubmitted);
  }
}
