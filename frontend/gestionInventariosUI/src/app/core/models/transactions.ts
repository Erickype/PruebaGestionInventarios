export interface TransactionDto {
  id: string;
  date: string;
  type: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  detail?: string;
}

export interface TransactionCreateDto {
  type: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  detail?: string;
}
