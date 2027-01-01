"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  ALL_SIZES,
  CategoryChip,
  PRODUCTS,
  SizeOption,
  STORE_INFO,
} from "@/data/store";

export interface CartItem {
  productId: string;
  size: SizeOption;
  qty: number;
}

export interface CartTotals {
  rawSubtotal: number;
  finalTotal: number;
  singleEligibleQty: number;
  comboGroupsApplied: number;
  comboSavings: number;
  remainderToNextCombo: number;
  hasPreMadeCombo: boolean;
  isAnyComboApplied: boolean;
}

interface CartContextValue {
  cart: CartItem[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: CategoryChip;
  setActiveCategory: (cat: CategoryChip) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSizeGuideOpen: boolean;
  setIsSizeGuideOpen: (open: boolean) => void;
  addToCart: (
    productId: string,
    size: SizeOption,
    qty?: number,
    openCart?: boolean
  ) => void;
  addComboSelectionToCart: (
    selections: { productId: string; size: SizeOption }[]
  ) => void;
  updateQty: (productId: string, size: SizeOption, qty: number) => void;
  removeItem: (productId: string, size: SizeOption) => void;
  clearCart: () => void;
  cartCount: number;
  totals: CartTotals;
  toast: string | null;
  showToast: (msg: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "stylebags_meesho_cart_v1";

function sanitizeStoredCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const merged: CartItem[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const item = entry as Partial<CartItem>;
    if (typeof item.productId !== "string") continue;

    const prod = PRODUCTS.find((p) => p.id === item.productId);
    if (!prod) continue;

    const size = ALL_SIZES.includes(item.size as SizeOption)
      ? (item.size as SizeOption)
      : "Pearl";
    const qty =
      typeof item.qty === "number" && Number.isFinite(item.qty)
        ? Math.floor(item.qty)
        : 0;
    if (qty <= 0) continue;

    const existing = merged.find(
      (m) => m.productId === prod.id && m.size === size
    );
    if (existing) {
      existing.qty += qty;
    } else {
      merged.push({ productId: prod.id, size, qty });
    }
  }

  return merged;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryChip>("all");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setCart(sanitizeStoredCart(parsed));
      }
    } catch {
      // Ignore corrupted localStorage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart, hydrated]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const addToCart = useCallback(
    (productId: string, size: SizeOption, qty = 1, openCart = true) => {
      const safeQty = Math.max(1, Math.floor(qty));
      setCart((prev) => {
        const idx = prev.findIndex(
          (i) => i.productId === productId && i.size === size
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + safeQty };
          return next;
        }
        return [...prev, { productId, size, qty: safeQty }];
      });
      const prod = PRODUCTS.find((p) => p.id === productId);
      showToast(
        prod ? `Added ${prod.name} (${size}) to Cart` : "Added to Cart"
      );
      if (openCart) setIsCartOpen(true);
    },
    [showToast]
  );

  const addComboSelectionToCart = useCallback(
    (selections: { productId: string; size: SizeOption }[]) => {
      setCart((prev) => {
        const next = [...prev];
        for (const sel of selections) {
          const idx = next.findIndex(
            (i) => i.productId === sel.productId && i.size === sel.size
          );
          if (idx >= 0) {
            next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
          } else {
            next.push({ productId: sel.productId, size: sel.size, qty: 1 });
          }
        }
        return next;
      });
      showToast("Buy 2 Get 1 Free Combo added to Cart! You saved ₹600");
      setIsCartOpen(true);
    },
    [showToast]
  );

  const updateQty = useCallback(
    (productId: string, size: SizeOption, qty: number) => {
      if (qty <= 0) {
        setCart((prev) =>
          prev.filter((i) => !(i.productId === productId && i.size === size))
        );
        return;
      }
      setCart((prev) =>
        prev.map((i) =>
          i.productId === productId && i.size === size
            ? { ...i, qty: Math.floor(qty) }
            : i
        )
      );
    },
    []
  );

  const removeItem = useCallback((productId: string, size: SizeOption) => {
    setCart((prev) =>
      prev.filter((i) => !(i.productId === productId && i.size === size))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, i) => sum + i.qty, 0),
    [cart]
  );

  const totals = useMemo<CartTotals>(() => {
    let singleEligibleQty = 0;
    let premadeComboTotal = 0;
    let hasPreMadeCombo = false;
    let rawSubtotal = 0;

    for (const item of cart) {
      const prod = PRODUCTS.find((p) => p.id === item.productId);
      if (!prod) continue;
      rawSubtotal += prod.price * item.qty;
      if (prod.eligibleForCombo) {
        singleEligibleQty += item.qty;
      } else {
        hasPreMadeCombo = true;
        premadeComboTotal += prod.price * item.qty;
      }
    }

    const comboGroupsApplied = Math.floor(
      singleEligibleQty / STORE_INFO.comboGroupSize
    );
    const remainderSingles = singleEligibleQty % STORE_INFO.comboGroupSize;
    const comboSavings = comboGroupsApplied * STORE_INFO.comboSavingsPerGroup;
    const singleEligibleTotal =
      comboGroupsApplied * STORE_INFO.comboPrice +
      remainderSingles * STORE_INFO.singlePrice;

    const finalTotal = singleEligibleTotal + premadeComboTotal;
    const remainderToNextCombo =
      singleEligibleQty > 0 && remainderSingles > 0
        ? STORE_INFO.comboGroupSize - remainderSingles
        : 0;

    return {
      rawSubtotal,
      finalTotal,
      singleEligibleQty,
      comboGroupsApplied,
      comboSavings,
      remainderToNextCombo,
      hasPreMadeCombo,
      isAnyComboApplied: comboGroupsApplied > 0 || hasPreMadeCombo,
    };
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        searchQuery,
        setSearchQuery,
        activeCategory,
        setActiveCategory,
        isCartOpen,
        setIsCartOpen,
        isSizeGuideOpen,
        setIsSizeGuideOpen,
        addToCart,
        addComboSelectionToCart,
        updateQty,
        removeItem,
        clearCart,
        cartCount,
        totals,
        toast,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
