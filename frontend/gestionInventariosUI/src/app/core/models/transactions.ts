import { ProductDto } from "./products";

export interface TransactionDto {
  id: string;
  date: string;
  type: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  detail?: string;

  product: ProductDto
}

export interface TransactionCreateDto {
  type: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  detail?: string;
}
