import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

import type { MenuItem } from "@/data/menu-items";

export type OrderItem = {
  quantity: number;
  menuItem: MenuItem;
};

type PreOrderContextValue = {
  orderItems: OrderItem[];
  notes: string;
  addItem: (menuItem: MenuItem) => void;
  setQuantity: (menuItemName: string, quantity: number) => void;
  setNotes: (notes: string) => void;
  clearPreOrder: () => void;
};

const PreOrderContext = createContext<PreOrderContextValue | null>(null);

export function PreOrderProvider({ children }: { children: ReactNode }) {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [notes, setNotes] = useState("");

  function addItem(menuItem: MenuItem) {
    setOrderItems((currentItems) => {
      const existing = currentItems.find((item) => item.menuItem.name === menuItem.name);
      if (existing) {
        return currentItems.map((item) =>
          item.menuItem.name === menuItem.name
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...currentItems, { menuItem, quantity: 1 }];
    });
  }

  function setQuantity(menuItemName: string, quantity: number) {
    setOrderItems((currentItems) => {
      if (quantity <= 0) {
        return currentItems.filter((item) => item.menuItem.name !== menuItemName);
      }
      return currentItems.map((item) =>
        item.menuItem.name === menuItemName ? { ...item, quantity } : item,
      );
    });
  }

  function clearPreOrder() {
    setOrderItems([]);
    setNotes("");
  }

  return (
    <PreOrderContext.Provider value={{ orderItems, notes, addItem, setQuantity, setNotes, clearPreOrder }}>
      {children}
    </PreOrderContext.Provider>
  );
}

export function usePreOrder() {
  const context = useContext(PreOrderContext);
  if (!context) {
    throw new Error("usePreOrder must be used inside PreOrderProvider");
  }
  return context;
}
