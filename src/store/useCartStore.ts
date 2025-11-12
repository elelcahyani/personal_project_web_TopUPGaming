import { create } from 'zustand';
import { CartItem, Game, TopUpOption } from '../types';

interface CartState {
  items: CartItem[];
  addItem: (game: Game, topUpOption: TopUpOption) => void;
  removeItem: (gameId: string) => void;
  updateQuantity: (gameId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (game, topUpOption) => {
    const items = get().items;
    const existingItem = items.find((item) => item.game.id === game.id);

    if (existingItem) {
      set({
        items: items.map((item) =>
          item.game.id === game.id
            ? { ...item, topUpOption, quantity: item.quantity + 1 }
            : item
        ),
      });
    } else {
      set({ items: [...items, { game, topUpOption, quantity: 1 }] });
    }
  },
  removeItem: (gameId) =>
    set((state) => ({
      items: state.items.filter((item) => item.game.id !== gameId),
    })),
  updateQuantity: (gameId, quantity) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.game.id === gameId ? { ...item, quantity } : item
      ),
    })),
  clearCart: () => set({ items: [] }),
  getTotalPrice: () => {
    const items = get().items;
    return items.reduce(
      (total, item) => total + item.topUpOption.priceNumber * item.quantity,
      0
    );
  },
  getTotalItems: () => {
    const items = get().items;
    return items.reduce((total, item) => total + item.quantity, 0);
  },
}));
