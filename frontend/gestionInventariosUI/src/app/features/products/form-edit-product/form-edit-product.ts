import { Component, inject, Input } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { DynamicDialogRef, DialogService, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { ProductsService } from '../../../core/services/products';
import { ProductCreateDto, ProductDto, ProductUpdateDto } from '../../../core/models/products';

import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-form-edit-product',
  imports: [ReactiveFormsModule, InputTextModule, ButtonModule, MessageModule, InputNumberModule,
    ButtonModule, ToastModule
  ],
  templateUrl: './form-edit-product.html',
  styleUrl: './form-edit-product.css',
  providers: [DialogService, ProductsService, MessageService]
})
export class FormEditProduct {
  form: FormGroup

  formSubmitted = false;

  @Input()
  product: ProductDto

  constructor(private fb: FormBuilder, private ref: DynamicDialogRef,
    private productsService: ProductsService,
    private messageService: MessageService,
    public config: DynamicDialogConfig
  ) {
    this.product = (config.inputValues as { product: ProductDto }).product

    this.form = this.fb.group({
      id: [this.product.id, Validators.required],
      name: [this.product.name, Validators.required],
      description: [this.product.description],
      category: [this.product.category, Validators.required],
      imageURL: [this.product.imageUrl, [
        Validators.required
      ]],
      price: [this.product.price, [Validators.required, Validators.min(1)]],
      stock: [this.product.stock, [Validators.required, Validators.min(1)]],
    })
  }

  onSubmit() {
    this.formSubmitted = true;
    if (this.form.valid) {
      const product: ProductUpdateDto = {
        id: this.form.value.id,
        name: this.form.value.name,
        category: this.form.value.category,
        price: this.form.value.price,
        stock: this.form.value.stock,
        description: this.form.value.description,
        imageUrl: this.form.value.imageURL
      }

      this.productsService.updateProduct(product.id, product).subscribe({
        next: _ => {
          this.formSubmitted = false;
          this.ref.close(true)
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
