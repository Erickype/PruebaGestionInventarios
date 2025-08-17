import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductCreateDto, ProductDto, ProductUpdateDto } from '../models/products';
import { PagedResult } from '../models/shared';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private readonly baseUrl = 'http://localhost:5182/api/products';

  constructor(private http: HttpClient) {}

  /** Listado con filtros y paginación */
  getProducts(
    pageNumber: number,
    pageSize: number,
    name?: string,
    category?: string,
    minPrice?: number,
    maxPrice?: number,
    inStock?: boolean
  ): Observable<PagedResult<ProductDto>> {
    let params = new HttpParams()
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize);

    if (name)       params = params.set('name', name);
    if (category)   params = params.set('category', category);
    if (minPrice != null) params = params.set('minPrice', minPrice);
    if (maxPrice != null) params = params.set('maxPrice', maxPrice);
    if (inStock != null)  params = params.set('inStock', inStock);

    return this.http.get<PagedResult<ProductDto>>(this.baseUrl, { params });
  }

  /** Obtener un producto por ID */
  getProduct(id: string): Observable<ProductDto> {
    return this.http.get<ProductDto>(`${this.baseUrl}/${id}`);
  }

  /** Crear producto nuevo */
  createProduct(dto: ProductCreateDto): Observable<ProductDto> {
    return this.http.post<ProductDto>(this.baseUrl, dto);
  }

  /** Actualizar un producto existente */
  updateProduct(id: string, dto: ProductUpdateDto): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, dto);
  }

  /** Eliminar un producto */
  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
