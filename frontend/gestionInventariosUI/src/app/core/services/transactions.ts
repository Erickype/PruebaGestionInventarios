import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PagedResult } from '../models/shared';
import { TransactionCreateDto, TransactionDto } from '../models/transactions';

@Injectable({
  providedIn: 'root'
})
export class Transactions {
  private readonly baseUrl = 'http://localhost:5296/api/transactions';

  constructor(private http: HttpClient) { }

  getTransactions(
    pageNumber: number,
    pageSize: number,
    productId?: string,
    type?: string,
    dateFrom?: string,
    dateTo?: string
  ): Observable<PagedResult<TransactionDto>> {
    let params = new HttpParams()
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize);

    if (productId) params = params.set('productId', productId);
    if (type) params = params.set('type', type);
    if (dateFrom) params = params.set('dateFrom', dateFrom);
    if (dateTo) params = params.set('dateTo', dateTo);

    return this.http.get<PagedResult<TransactionDto>>(this.baseUrl, { params });
  }

  getTransaction(id: string): Observable<TransactionDto> {
    return this.http.get<TransactionDto>(`${this.baseUrl}/${id}`);
  }

  createTransaction(dto: TransactionCreateDto): Observable<TransactionDto> {
    return this.http.post<TransactionDto>(this.baseUrl, dto);
  }

  deleteTransaction(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
