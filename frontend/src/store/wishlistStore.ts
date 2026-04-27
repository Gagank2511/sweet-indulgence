import { create } from 'zustand';
import { WishlistItem } from '../types';
import { userService } from '../services/userService';
import toast from 'react-hot-toast';

interface WishlistState {
  items: WishlistItem[];
  fetchWishlist: () => Promise<void>;
  toggle: (productId: number) => Promise<void>;
  isWishlisted: (productId: number) => boolean;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: [],

  fetchWishlist: async () => {
    try {
      const items = await userService.getWishlist();
      set({ items });
    } catch {}
  },

  toggle: async (productId) => {
    try {
      const result = await userService.toggleWishlist(productId);
      await get().fetchWishlist();
      toast.success(result.action === 'added' ? 'Added to wishlist!' : 'Removed from wishlist');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Please log in first');
    }
  },

  isWishlisted: (productId) => get().items.some((i) => i.productId === productId),
}));
