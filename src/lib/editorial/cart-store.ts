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

let state: CatalogState = {
  searchQuery: "",
  selectedCategory: "All",
  selectedBrand: "All",
  sortBy: "featured",
  cart: [],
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
    catalogActions.showToast("Added to cart");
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
