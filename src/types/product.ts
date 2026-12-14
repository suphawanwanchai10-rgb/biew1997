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
}
