import api from './api';
import { Order } from '../types';

export const orderService = {
  createOrder: (addressId?: number) =>
    api.post<Order>('/orders', { addressId }).then((r) => r.data),
  getOrders: () => api.get<Order[]>('/orders').then((r) => r.data),
  getOrder: (id: number) => api.get<Order>(`/orders/${id}`).then((r) => r.data),
};
