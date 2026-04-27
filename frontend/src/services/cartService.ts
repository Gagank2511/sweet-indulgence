import api from './api';
import { CartItem } from '../types';

export const cartService = {
  getCart: () => api.get<CartItem[]>('/cart').then((r) => r.data),
  addToCart: (productId: number, quantity = 1) =>
    api.post<CartItem>('/cart', { productId, quantity }).then((r) => r.data),
  updateCart: (id: number, quantity: number) =>
    api.put(`/cart/${id}`, { quantity }).then((r) => r.data),
  removeFromCart: (id: number) =>
    api.delete(`/cart/${id}`).then((r) => r.data),
  clearCart: () => api.delete('/cart/clear').then((r) => r.data),
};
