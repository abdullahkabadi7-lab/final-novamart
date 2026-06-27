import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { products as ALL, type Product } from "@/data/products";

export interface CartItem {
  id: string;
  qty: number;
  color?: string;
  size?: string;
}

interface ShopContextValue {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (id: string, opts?: { qty?: number; color?: string; size?: string; silent?: boolean }) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  inWishlist: (id: string) => boolean;
  cartCount: number;
  cartSubtotal: number;
  resolvedCart: (CartItem & { product: Product })[];
}

const ShopContext = createContext<ShopContextValue | null>(null);

const STORAGE = { cart: "novamart:cart", wish: "novamart:wishlist" };

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const c = localStorage.getItem(STORAGE.cart);
      const w = localStorage.getItem(STORAGE.wish);
      if (c) setCart(JSON.parse(c));
      if (w) setWishlist(JSON.parse(w));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE.cart, JSON.stringify(cart));
  }, [cart, hydrated]);
  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE.wish, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  const addToCart: ShopContextValue["addToCart"] = useCallback((id, opts = {}) => {
    const { qty = 1, color, size, silent } = opts;
    setCart((prev) => {
      const i = prev.findIndex((x) => x.id === id && x.color === color && x.size === size);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + qty };
        return next;
      }
      return [...prev, { id, qty, color, size }];
    });
    if (!silent) {
      const p = ALL.find((x) => x.id === id);
      toast.success("Added to cart", { description: p?.name });
    }
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    setCart((prev) => prev.map((x) => (x.id === id ? { ...x, qty: Math.max(1, qty) } : x)));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) => {
      if (prev.includes(id)) {
        toast("Removed from wishlist");
        return prev.filter((x) => x !== id);
      }
      toast.success("Added to wishlist");
      return [...prev, id];
    });
  }, []);

  const inWishlist = useCallback((id: string) => wishlist.includes(id), [wishlist]);

  const resolvedCart = useMemo(
    () =>
      cart
        .map((c) => {
          const product = ALL.find((p) => p.id === c.id);
          return product ? { ...c, product } : null;
        })
        .filter(Boolean) as (CartItem & { product: Product })[],
    [cart],
  );

  const cartCount = useMemo(() => cart.reduce((s, x) => s + x.qty, 0), [cart]);
  const cartSubtotal = useMemo(
    () => resolvedCart.reduce((s, x) => s + x.product.price * x.qty, 0),
    [resolvedCart],
  );

  const value: ShopContextValue = {
    cart,
    wishlist,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    toggleWishlist,
    inWishlist,
    cartCount,
    cartSubtotal,
    resolvedCart,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}
