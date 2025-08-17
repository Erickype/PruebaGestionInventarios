import { Component, OnInit } from '@angular/core';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { RatingModule } from 'primeng/rating';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { ProductsService } from '../../../core/services/products';
import { ProductDto } from '../../../core/models/products';
import { PagedResult } from '../../../core/models/shared';

@Component({
  selector: 'app-product-list',
  imports: [TableModule, TagModule, RatingModule, ButtonModule, CommonModule],
  providers: [ProductsService],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {
  pagination!: PagedResult<ProductDto>
  products!: ProductDto[]
  totalItems!: number

  constructor(private productsService: ProductsService) { }

  ngOnInit() {
    this.productsService.getProducts(1, 10)
      .subscribe(response => {
        this.pagination = response;
        this.products = response.items;
        this.totalItems = response.totalItems;
      });
  }
}
