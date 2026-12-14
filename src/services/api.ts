import type { Category, Product } from '../types/product';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'https://api.kruoh.dev').replace(/\/+$/, '');
const API_TOKEN = (import.meta.env.VITE_API_TOKEN || '').trim();

async function fetchWithAuth<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = new Headers(options.headers || {});

  headers.set('Accept', 'application/json');
  if (API_TOKEN) {
    headers.set('Authorization', `Bearer ${API_TOKEN}`);
  }

  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    const errorBody = await res.json().catch(() => null);
    throw new Error(errorBody?.message || `HTTP ${res.status}: ${res.statusText}`);
  }

  const json = await res.json();
  return json.data;
}

export const productService = {
  async getProducts(): Promise<Product[]> {
    const data = await fetchWithAuth<Product[]>('/api/products?limit=100');
    return Array.isArray(data) ? data : [];
  },

  async getCategories(): Promise<Category[]> {
    const data = await fetchWithAuth<Category[]>('/api/categories');
    return Array.isArray(data) ? data : [];
  }
};
