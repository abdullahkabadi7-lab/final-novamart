import { Link, useRouterState } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useShop } from "@/store/shop-store";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const megaCategories = [
  { name: "Electronics", desc: "Audio, cameras, smart home", to: "/shop", search: { category: "Electronics" as const } },
  { name: "Fashion", desc: "Outerwear, basics, denim", to: "/shop", search: { category: "Fashion" as const } },
  { name: "Shoes", desc: "Sneakers, loafers, runners", to: "/shop", search: { category: "Shoes" as const } },
  { name: "Accessories", desc: "Watches, eyewear, leather", to: "/shop", search: { category: "Accessories" as const } },
  { name: "Home Decor", desc: "Lighting, textiles, ceramics", to: "/shop", search: { category: "Home Decor" as const } },
];

export function Navbar() {
  const { cartCount, wishlist } = useShop();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled ? "glass border-b border-border/60" : "bg-background",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full hover:bg-muted lg:hidden"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link to="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl gradient-brand text-white text-sm font-black shadow-elevated">
            N
          </span>
          <span className="text-lg lg:text-xl">NovaMart</span>
        </Link>

        <nav className="ml-6 hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-3 py-2 text-sm font-medium text-foreground/80 transition hover:bg-muted hover:text-foreground"
              activeProps={{ className: "bg-muted text-foreground font-semibold" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            onMouseEnter={() => setMega(true)}
            onMouseLeave={() => setMega(false)}
            onClick={() => setMega((v) => !v)}
            className="rounded-full px-3 py-2 text-sm font-medium text-foreground/80 transition hover:bg-muted hover:text-foreground"
          >
            Categories
          </button>
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <div className="hidden items-center gap-2 rounded-full bg-muted px-4 py-2 md:flex md:w-72">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Link to="/shop" className="flex-1 text-sm text-muted-foreground hover:text-foreground">
              Search products...
            </Link>
            <kbd className="rounded bg-background px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
              ⌘K
            </kbd>
          </div>
          <Link
            to="/shop"
            aria-label="Search"
            className="grid h-10 w-10 place-items-center rounded-full hover:bg-muted md:hidden"
          >
            <Search className="h-5 w-5" />
          </Link>
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-muted"
          >
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-sale px-1 text-[10px] font-bold text-sale-foreground">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link
            to="/cart"
            aria-label="Cart"
            className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-muted"
          >
            <ShoppingBag className="h-5 w-5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 25 }}
                  className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full gradient-brand px-1 text-[10px] font-bold text-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
          <button
            type="button"
            aria-label="Account"
            className="hidden h-10 w-10 place-items-center rounded-full hover:bg-muted sm:grid"
          >
            <User className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mega && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            onMouseEnter={() => setMega(true)}
            onMouseLeave={() => setMega(false)}
            className="absolute inset-x-0 top-full hidden border-t border-border bg-background shadow-elevated lg:block"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-5 gap-4 p-8">
              {megaCategories.map((c) => (
                <Link
                  key={c.name}
                  to={c.to}
                  search={c.search}
                  className="group rounded-2xl border border-border p-5 transition hover:border-primary hover:bg-muted"
                >
                  <div className="text-sm font-bold text-foreground group-hover:text-primary">{c.name}</div>
                  <p className="mt-1 text-xs text-muted-foreground">{c.desc}</p>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-foreground/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 left-0 z-50 flex w-80 max-w-[85vw] flex-col bg-background p-6 lg:hidden"
            >
              <div className="flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 font-bold">
                  <span className="grid h-9 w-9 place-items-center rounded-xl gradient-brand text-white text-sm font-black">
                    N
                  </span>
                  NovaMart
                </Link>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full hover:bg-muted"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-8 flex flex-col gap-1">
                {nav.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="rounded-xl px-4 py-3 text-base font-medium hover:bg-muted"
                    activeProps={{ className: "bg-muted font-semibold" }}
                    activeOptions={{ exact: item.to === "/" }}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="mt-2 px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Categories
                </div>
                {megaCategories.map((c) => (
                  <Link
                    key={c.name}
                    to={c.to}
                    search={c.search}
                    className="rounded-xl px-4 py-2.5 text-sm text-foreground/80 hover:bg-muted"
                  >
                    {c.name}
                  </Link>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
