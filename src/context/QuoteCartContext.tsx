"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { QuoteCartItem } from "@/types";

const STORAGE_KEY = "ml_quote_cart_v1";

interface QuoteCartContextValue {
  items: QuoteCartItem[];
  totalItems: number;
  lastAddedAt: number;
  lastAddedProductName: string | null;
  addItem: (item: QuoteCartItem) => void;
  updateQuantity: (sku: string, quantity: number) => void;
  removeItem: (sku: string) => void;
  clearCart: () => void;
}

const QuoteCartContext = createContext<QuoteCartContextValue | null>(null);

export function QuoteCartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteCartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [lastAddedAt, setLastAddedAt] = useState(0);
  const [lastAddedProductName, setLastAddedProductName] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items, hydrated]);

  const addItem = (item: QuoteCartItem) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) =>
          i.sku === item.sku &&
          (i.selectedColorHe || "") === (item.selectedColorHe || "") &&
          (i.brandingMethod || "") === (item.brandingMethod || "")
      );
      if (existing) {
        return prev.map((i) =>
          i.sku === item.sku &&
          (i.selectedColorHe || "") === (item.selectedColorHe || "") &&
          (i.brandingMethod || "") === (item.brandingMethod || "")
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, item];
    });
    setLastAddedProductName(item.nameHe);
    setLastAddedAt(Date.now());
  };

  const updateQuantity = (sku: string, quantity: number) => {
    const safeQty = Math.max(1, quantity);
    setItems((prev) =>
      prev.map((i) => (i.sku === sku ? { ...i, quantity: safeQty } : i))
    );
  };

  const removeItem = (sku: string) => {
    setItems((prev) => prev.filter((i) => i.sku !== sku));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.length;

  return (
    <QuoteCartContext.Provider
      value={{
        items,
        totalItems,
        lastAddedAt,
        lastAddedProductName,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </QuoteCartContext.Provider>
  );
}

export function useQuoteCart() {
  const ctx = useContext(QuoteCartContext);
  if (!ctx) {
    throw new Error("useQuoteCart must be used within QuoteCartProvider");
  }
  return ctx;
}
