import { Component, OnInit } from '@angular/core';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { RatingModule } from 'primeng/rating';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { ProductsService } from '../../../core/services/products';
import { ProductDto } from '../../../core/models/products';
import { PagedResult } from '../../../core/models/shared';
import { BadgeModule } from 'primeng/badge';
import { InputNumber } from 'primeng/inputnumber';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  imports: [
    TableModule,
    TagModule,
    RatingModule, ButtonModule, CommonModule, BadgeModule, InputNumber,
    FormsModule
  ],
  providers: [ProductsService],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {
  pagination?: PagedResult<ProductDto>
  products: ProductDto[] = []
  totalItems: number = 0
  initialRows = 3

  constructor(private productsService: ProductsService) { }

  ngOnInit(): void {
    this.productsService.getProducts(1, this.initialRows)
      .subscribe(response => {
        this.pagination = response;
        this.products = response.items;
        this.totalItems = response.totalItems;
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
