export interface ProductDto {
  id: string;
  name: string;
  description?: string;
  category: string;
  imageUrl?: string;
  price: number;
  stock: number;
  createdAt: string; // ISO date
  updatedAt: string; // ISO date
}

export interface ProductCreateDto {
  name: string;
  description?: string;
  category: string;
  imageUrl?: string;
  price: number;
  stock: number;
}

export interface ProductUpdateDto extends ProductCreateDto {
  id: string;
}
