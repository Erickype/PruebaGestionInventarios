import { Component, OnDestroy, OnInit } from '@angular/core';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { RatingModule } from 'primeng/rating';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { ProductsService } from '../../../core/services/products';
import { ProductDto } from '../../../core/models/products';
import { PagedResult } from '../../../core/models/shared';
import { BadgeModule } from 'primeng/badge';
import { FormsModule } from '@angular/forms';
import { DynamicDialogModule, DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { FormAddProduct } from '../form-add-product/form-add-product';

import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
import { FormEditProduct } from '../form-edit-product/form-edit-product';

@Component({
  selector: 'app-product-list',
  imports: [
    TableModule,
    TagModule,
    RatingModule, ButtonModule, CommonModule, BadgeModule,
    FormsModule,
    DynamicDialogModule,
    ButtonModule,
    Toast
  ],
  providers: [ProductsService, DialogService, MessageService],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit, OnDestroy {
  pagination?: PagedResult<ProductDto>
  products: ProductDto[] = []
  totalItems: number = 0
  initialRows = 3

  ref: DynamicDialogRef | undefined;

  constructor(private productsService: ProductsService, public dialogService: DialogService,
    private messageService: MessageService
  ) { }

  ngOnDestroy(): void {
    if (this.ref) {
      this.ref.close();
    }
  }

  ngOnInit(): void {
    this.productsService.getProducts(1, this.initialRows)
      .subscribe(response => {
        this.pagination = response;
        this.products = response.items;
        this.totalItems = response.totalItems;
      });
  }

  addDlg() {
    this.ref = this.dialogService.open(FormAddProduct, {
      header: 'Nuevo producto',
      closable: true,
      modal: true,
    });
    this.ref.onClose.subscribe((product: ProductDto) => {
      if (product) {
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Producto creado: ' + product.name });

        this.productsService.getProducts(1, this.pagination!.pageSize)
          .subscribe(response => {
            this.pagination = response;
            this.products = response.items;
            this.totalItems = response.totalItems;
          });
      }
    });
  }

  editDlg(product: ProductDto) {
    this.ref = this.dialogService.open(FormEditProduct, {
      header: 'Editar producto',
      closable: true,
      modal: true,
      inputValues: {
        product: product
      }
    });
    this.ref.onClose.subscribe((success: boolean) => {
      if (success) {
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Producto actualizado: ' + product.name });

        this.productsService.getProducts(1, this.pagination!.pageSize)
          .subscribe(response => {
            this.pagination = response;
            this.products = response.items;
            this.totalItems = response.totalItems;
          });
      }
    });
  }

  fetchData($event: TableLazyLoadEvent) {
    let page = 1
    if (this.pagination) {
      page = $event.first! / $event.rows! + 1
      if (page > this.pagination.totalPages) {
        page = 1
      }
    }

    const filters = $event.filters
    const name = filters?.['name'] as any;
    const category = filters?.['category'] as any;
    const minPrice = filters?.['minPrice'] as any;
    const maxPrice = filters?.['maxPrice'] as any;
    const inStock = filters?.['inStock'] as any;

    this.productsService.getProducts(page, $event.rows!,
      name?.value, category?.value, minPrice?.value, maxPrice?.value, inStock?.value)
      .subscribe(response => {
        this.pagination = response;
        this.products = response.items;
        this.totalItems = response.totalItems;
      });
  }

  stockSeverity(product: ProductDto) {
    if (product.stock === 0) return 'danger';
    else if (product.stock > 0 && product.stock < 10) return 'warn';
    else return 'success';
  }
}
