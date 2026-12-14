import type { ApiResponse, Category, Product } from '../types/product';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'https://api.kruoh.dev').replace(/\/+$/, '');
const API_TOKEN = (import.meta.env.VITE_API_TOKEN || '').trim();

interface ApiErrorPayload {
  message?: string;
}

async function fetchWithAuth<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = new Headers(options.headers || {});

  headers.set('Accept', 'application/json');
  const activeToken =
    typeof window !== 'undefined'
      ? localStorage.getItem('user_token') || API_TOKEN
      : API_TOKEN;
  if (activeToken) {
    headers.set('Authorization', `Bearer ${activeToken}`);
  }

  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    const errorBody = (await res.json().catch(() => null)) as ApiErrorPayload | null;
    throw new Error(errorBody?.message || `HTTP ${res.status}: ${res.statusText}`);
  }

  const json: ApiResponse<T> = await res.json();
  return json.data;
}

export interface ProductQueryParams {
  category?: string;
  search?: string;
  limit?: number;
}

export const productService = {
  async getProducts(params?: ProductQueryParams): Promise<Product[]> {
    const query = new URLSearchParams();
    query.append('limit', String(params?.limit ?? 100));
    if (params?.category) query.append('category', params.category);
    if (params?.search) query.append('search', params.search);
    const qs = query.toString() ? `?${query.toString()}` : '';
    const data = await fetchWithAuth<Product[]>(`/api/products${qs}`);
    return Array.isArray(data) ? data : [];
  },

  async getProductById(id: string): Promise<Product> {
    return fetchWithAuth<Product>(`/api/products/${id}`);
  },

  async getCategories(): Promise<Category[]> {
    const data = await fetchWithAuth<Category[]>('/api/categories');
    return Array.isArray(data) ? data : [];
  }
};
