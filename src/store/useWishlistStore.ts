import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistState {
  wishlist: string[];
  addToWishlist: (gameId: string) => void;
  removeFromWishlist: (gameId: string) => void;
  isInWishlist: (gameId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      wishlist: [],
      
      addToWishlist: (gameId: string) => {
        const { wishlist } = get();
        if (!wishlist.includes(gameId)) {
          set({ wishlist: [...wishlist, gameId] });
        }
      },
      
      removeFromWishlist: (gameId: string) => {
        set((state) => ({
          wishlist: state.wishlist.filter((id) => id !== gameId),
        }));
      },
      
      isInWishlist: (gameId: string) => {
        return get().wishlist.includes(gameId);
      },
      
      clearWishlist: () => {
        set({ wishlist: [] });
      },
    }),
    {
      name: 'wishlist-storage',
    }
  )
);
