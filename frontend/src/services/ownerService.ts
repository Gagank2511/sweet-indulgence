import api from './api';
import { Product, Category, DashboardStats, PaginatedProducts, PaginatedOrders, PaginatedCustomers } from '../types';

export interface ProductPayload {
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: number;
  stock?: number;
  badge?: string;
  ingredients?: string;
  allergens?: string;
  isOrganic?: boolean;
  isGlutenFree?: boolean;
  isArtisan?: boolean;
  isPopular?: boolean;
  isNew?: boolean;
  isBestseller?: boolean;
  isActive?: boolean;
}

export const ownerService = {
  // Dashboard
  getDashboardStats: () =>
    api.get<DashboardStats>('/owner/dashboard').then((r) => r.data),

  // Products
  getProducts: (params?: Record<string, any>) =>
    api.get<PaginatedProducts>('/owner/products', { params }).then((r) => r.data),

  createProduct: (data: ProductPayload) =>
    api.post<Product>('/owner/products', data).then((r) => r.data),

  updateProduct: (id: number, data: Partial<ProductPayload>) =>
    api.put<Product>(`/owner/products/${id}`, data).then((r) => r.data),

  deleteProduct: (id: number) =>
    api.delete(`/owner/products/${id}`).then((r) => r.data),

  // Categories
  createCategory: (data: { name: string; description?: string; imageUrl?: string }) =>
    api.post<Category>('/owner/categories', data).then((r) => r.data),

  updateCategory: (id: number, data: { name?: string; description?: string; imageUrl?: string }) =>
    api.put<Category>(`/owner/categories/${id}`, data).then((r) => r.data),

  // Orders
  getOrders: (params?: Record<string, any>) =>
    api.get<PaginatedOrders>('/owner/orders', { params }).then((r) => r.data),

  updateOrderStatus: (id: number, status: string) =>
    api.patch(`/owner/orders/${id}/status`, { status }).then((r) => r.data),

  // Customers
  getCustomers: (params?: Record<string, any>) =>
    api.get<PaginatedCustomers>('/owner/customers', { params }).then((r) => r.data),
};
