import api from './api';
import { User, WishlistItem, Address } from '../types';

export const userService = {
  getProfile: () => api.get<User>('/user/profile').then((r) => r.data),
  updateProfile: (data: Partial<User>) =>
    api.put<User>('/user/profile', data).then((r) => r.data),
  getWishlist: () => api.get<WishlistItem[]>('/user/wishlist').then((r) => r.data),
  toggleWishlist: (productId: number) =>
    api.post('/user/wishlist', { productId }).then((r) => r.data),
  getAddresses: () => api.get<Address[]>('/user/addresses').then((r) => r.data),
  addAddress: (data: Omit<Address, 'id'>) =>
    api.post<Address>('/user/addresses', data).then((r) => r.data),
};
