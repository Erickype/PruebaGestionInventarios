import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';

import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Transactions } from '../../../core/services/transactions';
import { TransactionCreateDto } from '../../../core/models/transactions';
import { SelectModule } from 'primeng/select';
import { ProductDto } from '../../../core/models/products';
import { ProductsService } from '../../../core/services/products';

@Component({
  selector: 'app-form-add-transaction',
  imports: [
    ReactiveFormsModule, InputTextModule, ButtonModule, MessageModule, InputNumberModule,
    ButtonModule, ToastModule, SelectModule
  ],
  templateUrl: './form-add-transaction.html',
  styleUrl: './form-add-transaction.css',
  providers: [DialogService, MessageService, ProductsService]
})
export class FormAddTransaction implements OnInit {
  form: FormGroup

  formSubmitted = false;

  transactionTypes!: any[]

  products: ProductDto[] = []

  constructor(private fb: FormBuilder, private ref: DynamicDialogRef,
    private transactionsService: Transactions,
    private messageService: MessageService,
    private productsService: ProductsService
  ) {
    this.productsService.getProducts(1, 20).subscribe((res) => {
      this.products = res.items
    })

    this.form = this.fb.group({
      type: ['', Validators.required],
      productId: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      unitPrice: [1, [Validators.required, Validators.min(1)]],
      detail: [''],
    })
  }

  ngOnInit(): void {
    this.transactionTypes = [
      { label: 'Compra', value: 1 },
      { label: 'Venta', value: 2 },
    ];
  }

  onSubmit() {
    this.formSubmitted = true;
    if (this.form.valid) {
      const transaction: TransactionCreateDto = {
        type: this.form.value.type.value,
        productId: this.form.value.productId.id,
        quantity: this.form.value.quantity,
        unitPrice: this.form.value.unitPrice,
        detail: this.form.value.detail,
      }

      this.transactionsService.createTransaction(transaction).subscribe({
        next: res => {
          this.formSubmitted = false;
          this.ref.close(res)
        },
        error: err => {
          const errMsg = err?.error?.message || err?.message || 'Error desconocido';
          this.messageService.add({ severity: 'error', summary: 'Error', detail: "No existe stock" });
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
