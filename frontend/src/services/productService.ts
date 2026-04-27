import api from './api';
import { Product, PaginatedProducts, Category } from '../types';

export interface ProductFilters {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  order?: string;
  page?: number;
  limit?: number;
}

export const productService = {
  getProducts: (filters: ProductFilters = {}) =>
    api.get<PaginatedProducts>('/products', { params: filters }).then((r) => r.data),

  getProduct: (id: number) =>
    api.get<Product>(`/products/${id}`).then((r) => r.data),

  getCategories: () =>
    api.get<Category[]>('/products/categories').then((r) => r.data),

  getFeatured: () =>
    api.get<Product[]>('/products/featured').then((r) => r.data),
};
