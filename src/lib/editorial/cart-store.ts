import { useSyncExternalStore } from "react";
import type { CatalogCategory } from "./catalog";

export interface CartItem {
  id: string;
  qty: number;
}

export type SortOption = "featured" | "price-asc" | "price-desc" | "rating-desc" | "reviews-desc";

interface CatalogState {
  searchQuery: string;
  selectedCategory: CatalogCategory;
  selectedBrand: string;
  sortBy: SortOption;
  cart: CartItem[];
  cartOpen: boolean;
  toastMessage: string | null;
}

const STORAGE_KEY = "vns_shortlist_v1";

function loadPersistedCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item.id === "string" &&
        typeof item.qty === "number" &&
        item.qty > 0,
    );
  } catch {
    return [];
  }
}

function savePersistedCart(cart: CartItem[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage quota or private browsing errors.
  }
}

let state: CatalogState = {
  searchQuery: "",
  selectedCategory: "All",
  selectedBrand: "All",
  sortBy: "featured",
  cart: loadPersistedCart(),
  cartOpen: false,
  toastMessage: null,
};

const listeners = new Set<() => void>();
let toastTimeout: ReturnType<typeof setTimeout> | undefined;

function emit() {
  for (const listener of listeners) listener();
}

function setState(partial: Partial<CatalogState>) {
  state = { ...state, ...partial };
  if ("cart" in partial && partial.cart) {
    savePersistedCart(partial.cart);
  }
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return state;
}

export const catalogActions = {
  setSearchQuery: (searchQuery: string) => setState({ searchQuery }),
  setSelectedCategory: (selectedCategory: CatalogCategory) => setState({ selectedCategory }),
  setSelectedBrand: (selectedBrand: string) => setState({ selectedBrand }),
  setSortBy: (sortBy: SortOption) => setState({ sortBy }),
  resetFilters: () =>
    setState({
      searchQuery: "",
      selectedCategory: "All",
      selectedBrand: "All",
      sortBy: "featured",
    }),
  addToCart: (id: string) => {
    const existing = state.cart.find((item) => item.id === id);
    const nextCart = existing
      ? state.cart.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
      : [...state.cart, { id, qty: 1 }];
    setState({ cart: nextCart });
    catalogActions.showToast("Saved to label shortlist");
  },
  updateQty: (id: string, delta: number) => {
    const nextCart = state.cart
      .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
      .filter((item) => item.qty > 0);
    setState({ cart: nextCart });
  },
  setCartOpen: (cartOpen: boolean) => setState({ cartOpen }),
  clearCart: () => setState({ cart: [] }),
  showToast: (toastMessage: string) => {
    setState({ toastMessage });
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      setState({ toastMessage: null });
    }, 2200);
  },
};

export function useCatalogStore() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return {
    ...snapshot,
    ...catalogActions,
  };
}
