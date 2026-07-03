import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { products as ALL, type Product } from "@/data/products";

export interface CartItem {
  id: string;
  qty: number;
  color?: string;
  size?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarColor: string;
}

interface ShopContextValue {
  cart: CartItem[];
  wishlist: string[];
  user: User | null;
  addToCart: (id: string, opts?: { qty?: number; color?: string; size?: string; silent?: boolean }) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  inWishlist: (id: string) => boolean;
  login: (email: string, password: string) => void;
  signup: (name: string, email: string, password: string) => void;
  logout: () => void;
  cartCount: number;
  cartSubtotal: number;
  resolvedCart: (CartItem & { product: Product })[];
}

const ShopContext = createContext<ShopContextValue | null>(null);

const STORAGE = { 
  cart: "novamart:cart", 
  wish: "novamart:wishlist", 
  user: "novamart:user",
  users: "novamart:users"
};

const AVATAR_COLORS = [
  "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", 
  "#FFEAA7", "#DDA0DD", "#98D8C8", "#F7DC6F"
];

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const c = localStorage.getItem(STORAGE.cart);
      const w = localStorage.getItem(STORAGE.wish);
      const u = localStorage.getItem(STORAGE.user);
      if (c) setCart(JSON.parse(c));
      if (w) setWishlist(JSON.parse(w));
      if (u) setUser(JSON.parse(u));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE.cart, JSON.stringify(cart));
  }, [cart, hydrated]);
  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE.wish, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);
  useEffect(() => {
    if (hydrated) {
      if (user) localStorage.setItem(STORAGE.user, JSON.stringify(user));
      else localStorage.removeItem(STORAGE.user);
    }
  }, [user, hydrated]);

  const getUsers = useCallback(() => {
    try {
      const users = localStorage.getItem(STORAGE.users);
      return users ? JSON.parse(users) : [];
    } catch {
      return [];
    }
  }, []);

  const saveUsers = useCallback((users: User[]) => {
    localStorage.setItem(STORAGE.users, JSON.stringify(users));
  }, []);

  const login = useCallback((email: string, _password: string) => {
    const users = getUsers();
    const existingUser = users.find((u: User) => u.email === email);
    if (existingUser) {
      setUser(existingUser);
      toast.success("Logged in successfully!", { description: `Welcome back, ${existingUser.name}!` });
    } else {
      toast.error("Account not found", { description: "Please sign up first" });
    }
  }, [getUsers]);

  const signup = useCallback((name: string, email: string, _password: string) => {
    const users = getUsers();
    const existingUser = users.find((u: User) => u.email === email);
    if (existingUser) {
      toast.error("Account already exists", { description: "Please login instead" });
      return;
    }
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)]
    };
    const updatedUsers = [...users, newUser];
    saveUsers(updatedUsers);
    setUser(newUser);
    toast.success("Account created successfully!", { description: `Welcome, ${name}!` });
  }, [getUsers, saveUsers]);

  const logout = useCallback(() => {
    setUser(null);
    toast("Logged out successfully");
  }, []);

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
    user,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    toggleWishlist,
    inWishlist,
    login,
    signup,
    logout,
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
