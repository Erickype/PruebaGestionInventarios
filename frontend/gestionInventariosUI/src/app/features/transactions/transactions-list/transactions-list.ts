import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { DialogService, DynamicDialogModule, DynamicDialogRef } from 'primeng/dynamicdialog';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { Toast } from 'primeng/toast';
import { PagedResult } from '../../../core/models/shared';
import { TransactionDto } from '../../../core/models/transactions';
import { Transactions } from '../../../core/services/transactions';
import { SelectModule } from 'primeng/select';
import { FormAddTransaction } from '../form-add-transaction/form-add-transaction';

@Component({
  selector: 'app-transactions-list',
  imports: [
    TableModule,
    TagModule,
    ButtonModule, CommonModule, BadgeModule,
    FormsModule,
    DynamicDialogModule,
    Toast,
    SelectModule
  ],
  templateUrl: './transactions-list.html',
  styleUrl: './transactions-list.css',
  providers: [MessageService, DialogService, Transactions]
})
export class TransactionsList implements OnInit {
  pagination?: PagedResult<TransactionDto>
  transactions: TransactionDto[] = []
  totalItems: number = 0
  initialRows = 3

  transactionTypes!: any[]

  ref: DynamicDialogRef | undefined;

  constructor(private transactionsService: Transactions, public dialogService: DialogService,
    private messageService: MessageService
  ) { }

  ngOnInit(): void {
    this.transactionTypes = [
      { label: 'Compra', value: 1 },
      { label: 'Venta', value: 2 },
    ];
  }

  addDlg() {
    this.ref = this.dialogService.open(FormAddTransaction, {
      header: 'Nueva transacción',
      closable: true,
      modal: true,
    });
    this.ref.onClose.subscribe((transaction: TransactionDto) => {
      if (transaction) {
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Transacción creada: ' + transaction.date });

        this.transactionsService.getTransactions(1, this.pagination!.pageSize)
          .subscribe(response => {
            this.pagination = response;
            this.transactions = response.items;
            this.totalItems = response.totalItems;
          });
      }
    });
  }

  editDlg(transaction: TransactionDto) { }

  fetchData($event: TableLazyLoadEvent) {
    let page = 1
    if (this.pagination) {
      page = $event.first! / $event.rows! + 1
      if (page > this.pagination.totalPages) {
        page = 1
      }
    }

    const filters = $event.filters
    const type = filters?.['type'] as any;
    const product = filters?.['product'] as any;

    const startDateFilter = filters?.['startDate'] as any;
    const endDateFilter = filters?.['endDate'] as any;

    const start = startDateFilter?.value
      ? new Date(startDateFilter.value).toISOString()
      : undefined;

    const end = endDateFilter?.value
      ? new Date(endDateFilter.value).toISOString()
      : undefined;

    this.transactionsService.getTransactions(page, $event.rows!,
      product?.value, type?.value, start, end)
      .subscribe(response => {
        this.pagination = response;
        this.transactions = response.items;
        this.totalItems = response.totalItems;
      });
  }
}
