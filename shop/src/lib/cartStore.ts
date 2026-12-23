import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { BRAND } from '@/config/branding';

export interface CartItem {
  id: string;
  productId: number;
  variantId: number;
  name: string;
  variantName: string;
  priceToman: number;
  quantity: number;
  imageUrl?: string;
  unit?: string;
  maxStock?: number;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number, priceToman?: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  getTotalItems: () => number;
  getTotalToman: () => number;
}

const safeLocalStorage = {
  getItem: (key: string): string | null => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const val = window.localStorage.getItem(key);
        if (val) return val;
        // Check for legacy cart storage and migrate if needed
        if (key === BRAND.cartStorageKey) {
          const legacy = window.localStorage.getItem(BRAND.legacyCartStorageKey);
          if (legacy) {
            window.localStorage.setItem(BRAND.cartStorageKey, legacy);
            window.localStorage.removeItem(BRAND.legacyCartStorageKey);
            return legacy;
          }
        }
      }
    } catch {
      // fallback
    }
    return null;
  },
  setItem: (key: string, value: string): void => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } catch {
      // fallback
    }
  },
  removeItem: (key: string): void => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // fallback
    }
  },
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (item) => {
        const qtyToAdd = item.quantity ?? 1;
        const currentItems = get().items;
        const existingIndex = currentItems.findIndex((i) => i.id === item.id);

        if (existingIndex > -1) {
          const updated = [...currentItems];
          const newQty = updated[existingIndex].quantity + qtyToAdd;
          const max = item.maxStock ?? 999;
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: Math.min(newQty, max),
          };
          set({ items: updated });
        } else {
          set({
            items: [
              ...currentItems,
              {
                ...item,
                quantity: qtyToAdd,
              },
            ],
          });
        }
      },

      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },

      updateQuantity: (id, quantity, priceToman) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map((item) => {
            if (item.id !== id) return item;
            const max = item.maxStock ?? 999;
            return {
              ...item,
              quantity: Math.min(quantity, max),
              ...(priceToman !== undefined ? { priceToman } : {}),
            };
          }),
        });
      },

      clearCart: () => set({ items: [] }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),

      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      getTotalToman: () => {
        return get().items.reduce(
          (sum, item) => sum + item.priceToman * item.quantity,
          0
        );
      },
    }),
    {
      name: BRAND.cartStorageKey,
      storage: createJSONStorage(() => safeLocalStorage),
      partialize: (state) => ({ items: state.items } as CartState),
    }
  )
);
