"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  variantId: string;
  productId: string;
  slug: string;
  nombre: string;
  tamano: string;
  precio: number;
  precioOferta: number | null;
  imagenUrl?: string;
  stock: number;
  cantidad: number;
};

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, "cantidad">, cantidad?: number) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, cantidad: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (item, cantidad = 1) => {
        set((state) => {
          const existente = state.items.find((i) => i.variantId === item.variantId);

          if (existente) {
            const nuevaCantidad = Math.min(existente.cantidad + cantidad, existente.stock);
            return {
              items: state.items.map((i) =>
                i.variantId === item.variantId ? { ...i, cantidad: nuevaCantidad } : i
              ),
            };
          }

          return {
            items: [...state.items, { ...item, cantidad: Math.min(cantidad, item.stock) }],
          };
        });
      },

      removeItem: (variantId) => {
        set((state) => ({
          items: state.items.filter((i) => i.variantId !== variantId),
        }));
      },

      updateQuantity: (variantId, cantidad) => {
        set((state) => ({
          items: state.items
            .map((i) =>
              i.variantId === variantId
                ? { ...i, cantidad: Math.max(1, Math.min(cantidad, i.stock)) }
                : i
            )
            .filter((i) => i.cantidad > 0),
        }));
      },

      clearCart: () => set({ items: [] }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      totalItems: () => get().items.reduce((sum, i) => sum + i.cantidad, 0),
      totalPrice: () =>
        get().items.reduce((sum, i) => sum + (i.precioOferta ?? i.precio) * i.cantidad, 0),
    }),
    {
      name: "feeling-cart",
    }
  )
);