import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CartItem, MenuItem } from '@/types';

interface CartStore {
  restaurantId: string | null;
  items: CartItem[];

  // Actions
  addItem: (menuItem: MenuItem) => void;
  removeItem: (menuItemId: string) => void;
  updateQuantity: (menuItemId: string, quantity: number) => void;
  clearCart: () => void;

  // Computed values
  getSubtotal: () => number;
  getTotal: (deliveryFee: number) => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      restaurantId: null,
      items: [],

      addItem: (menuItem: MenuItem) => {
        const { restaurantId, items } = get();

        // If adding from a different restaurant, clear the cart
        if (restaurantId && restaurantId !== menuItem.restaurantId) {
          set({
            restaurantId: menuItem.restaurantId,
            items: [{ menuItem, quantity: 1 }],
          });
          return;
        }

        // Check if item already exists
        const existingItemIndex = items.findIndex(
          (item) => item.menuItem.id === menuItem.id
        );

        if (existingItemIndex > -1) {
          // Update quantity
          const newItems = [...items];
          newItems[existingItemIndex].quantity += 1;
          set({ items: newItems });
        } else {
          // Add new item
          set({
            restaurantId: menuItem.restaurantId,
            items: [...items, { menuItem, quantity: 1 }],
          });
        }
      },

      removeItem: (menuItemId: string) => {
        const { items } = get();
        const newItems = items.filter((item) => item.menuItem.id !== menuItemId);

        set({
          items: newItems,
          restaurantId: newItems.length === 0 ? null : get().restaurantId,
        });
      },

      updateQuantity: (menuItemId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(menuItemId);
          return;
        }

        const { items } = get();
        const newItems = items.map((item) =>
          item.menuItem.id === menuItemId
            ? { ...item, quantity }
            : item
        );
        set({ items: newItems });
      },

      clearCart: () => {
        set({ restaurantId: null, items: [] });
      },

      getSubtotal: () => {
        const { items } = get();
        return items.reduce(
          (total, item) => total + item.menuItem.price * item.quantity,
          0
        );
      },

      getTotal: (deliveryFee: number) => {
        return get().getSubtotal() + deliveryFee;
      },

      getItemCount: () => {
        const { items } = get();
        return items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => {
        // Check if window is defined (client-side)
        if (typeof window !== 'undefined') {
          return localStorage;
        }
        // Return a dummy storage for server-side
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        };
      }),
    }
  )
);
