export interface Category {
  _id: string;
  name: string;
  description?: string;
  image?: string;
}

export interface Product {
  _id: string;
  name: string;
  price: number;
  description?: string;
  category?: Category | string;
  categoryId?: Category | string;
  image?: string;
  images?: string[];
  stock?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

// โครงสร้างมาตรฐาน ApiResponse<T> ของ api.kruoh.dev
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  pagination?: PaginationMeta;
}
