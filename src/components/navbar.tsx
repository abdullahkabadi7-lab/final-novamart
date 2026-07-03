import { Link, useRouterState } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User, X, LogOut, Settings, Package, User as UserIcon, Star } from "lucide-react";
import { useEffect, useState, useRef } from "react";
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

type AuthView = "login" | "signup" | null;

export function Navbar() {
  const { cartCount, wishlist, user, login, signup, logout } = useShop();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [authView, setAuthView] = useState<AuthView>(null);
  const [scrolled, setScrolled] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Form states
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMega(false);
    setAccountOpen(false);
    setAuthView(null);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setAccountOpen(false);
        setAuthView(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail && loginPassword) {
      login(loginEmail, loginPassword);
      setLoginEmail("");
      setLoginPassword("");
      setAuthView(null);
      setAccountOpen(false);
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (signupName && signupEmail && signupPassword) {
      signup(signupName, signupEmail, signupPassword);
      setSignupName("");
      setSignupEmail("");
      setSignupPassword("");
      setAuthView(null);
      setAccountOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    setAccountOpen(false);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled ? "glass border-b border-border/60" : "bg-background"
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

          <div ref={accountRef} className="relative hidden sm:block">
            <button
              type="button"
              aria-label="Account"
              onClick={() => {
                setAccountOpen(!accountOpen);
                if (!user) setAuthView(null);
              }}
              className={cn(
                "h-10 w-10 grid place-items-center rounded-full transition",
                user 
                  ? "" 
                  : "bg-muted hover:bg-muted/80"
              )}
              style={user ? { backgroundColor: user.avatarColor } : undefined}
            >
              {user ? (
                <span className="text-sm font-bold uppercase text-white">
                  {user.name.charAt(0)}
                </span>
              ) : (
                <span className="text-xs font-semibold text-foreground">
                  Ac
                </span>
              )}
            </button>

            <AnimatePresence>
              {accountOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full z-50 mt-2 w-80 rounded-2xl bg-background shadow-elevated overflow-hidden"
                >
                  {user ? (
                    // Logged in dropdown
                    <div className="py-2">
                      <div className="px-4 py-3 border-b border-border">
                        <div className="flex items-center gap-3">
                          <div 
                            className="grid h-12 w-12 place-items-center rounded-full"
                            style={{ backgroundColor: user.avatarColor }}
                          >
                            <span className="text-base font-bold uppercase text-white">
                              {user.name.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <div className="font-semibold">{user.name}</div>
                            <div className="text-xs text-muted-foreground">{user.email}</div>
                          </div>
                        </div>
                      </div>
                      <div className="py-2">
                        {[
                          { icon: UserIcon, label: "My Profile", to: "/profile" },
                          { icon: Package, label: "Orders", to: "/orders" },
                          { icon: Heart, label: "Wishlist", to: "/wishlist" },
                          { icon: Settings, label: "Settings", to: "/settings" },
                        ].map((item, i) => (
                          <Link
                            key={i}
                            to={item.to}
                            onClick={() => setAccountOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-muted transition"
                          >
                            <item.icon className="h-4 w-4" />
                            {item.label}
                          </Link>
                        ))}
                      </div>
                      <div className="border-t border-border pt-2">
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-muted-foreground hover:bg-muted transition"
                        >
                          <LogOut className="h-4 w-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  ) : (
                    // Logged out dropdown
                    <div className="py-4">
                      {!authView ? (
                        <div className="px-4 space-y-2">
                          <button
                            type="button"
                            onClick={() => setAuthView("login")}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-3 text-sm font-semibold text-background"
                          >
                            Login
                          </button>
                          <button
                            type="button"
                            onClick={() => setAuthView("signup")}
                            className="flex w-full items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold hover:bg-muted"
                          >
                            Sign Up
                          </button>
                        </div>
                      ) : authView === "login" ? (
                        <div className="px-4">
                          <button
                            type="button"
                            onClick={() => setAuthView(null)}
                            className="mb-3 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                          >
                            <X className="h-3 w-3" />
                            Back
                          </button>
                          <h3 className="mb-4 text-lg font-bold">Login</h3>
                          <form onSubmit={handleLogin} className="space-y-3">
                            <div>
                              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Email</label>
                              <input
                                type="email"
                                value={loginEmail}
                                onChange={(e) => setLoginEmail(e.target.value)}
                                placeholder="you@example.com"
                                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                required
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Password</label>
                              <input
                                type="password"
                                value={loginPassword}
                                onChange={(e) => setLoginPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                required
                              />
                            </div>
                            <button
                              type="submit"
                              className="flex w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-3 text-sm font-semibold text-background"
                            >
                              Login
                            </button>
                          </form>
                          <p className="mt-4 text-center text-xs text-muted-foreground">
                            Don't have an account?{" "}
                            <button
                              type="button"
                              onClick={() => setAuthView("signup")}
                              className="font-semibold text-foreground underline"
                            >
                              Sign Up
                            </button>
                          </p>
                        </div>
                      ) : (
                        <div className="px-4">
                          <button
                            type="button"
                            onClick={() => setAuthView(null)}
                            className="mb-3 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                          >
                            <X className="h-3 w-3" />
                            Back
                          </button>
                          <h3 className="mb-4 text-lg font-bold">Sign Up</h3>
                          <form onSubmit={handleSignup} className="space-y-3">
                            <div>
                              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Name</label>
                              <input
                                type="text"
                                value={signupName}
                                onChange={(e) => setSignupName(e.target.value)}
                                placeholder="Your name"
                                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                required
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Email</label>
                              <input
                                type="email"
                                value={signupEmail}
                                onChange={(e) => setSignupEmail(e.target.value)}
                                placeholder="you@example.com"
                                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                required
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-xs font-semibold text-muted-foreground">Password</label>
                              <input
                                type="password"
                                value={signupPassword}
                                onChange={(e) => setSignupPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                required
                              />
                            </div>
                            <button
                              type="submit"
                              className="flex w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-3 text-sm font-semibold text-background"
                            >
                              Sign Up
                            </button>
                          </form>
                          <p className="mt-4 text-center text-xs text-muted-foreground">
                            Already have an account?{" "}
                            <button
                              type="button"
                              onClick={() => setAuthView("login")}
                              className="font-semibold text-foreground underline"
                            >
                              Login
                            </button>
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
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
                    onClick={() => setOpen(false)}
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
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-4 py-2.5 text-sm text-foreground/80 hover:bg-muted"
                  >
                    {c.name}
                  </Link>
                ))}

                <div className="mt-4 border-t border-border pt-4">
                  {user ? (
                    <div className="px-4">
                      <div className="flex items-center gap-3 py-2">
                        <div 
                          className="grid h-12 w-12 place-items-center rounded-full"
                          style={{ backgroundColor: user.avatarColor }}
                        >
                          <span className="text-base font-bold uppercase text-white">
                            {user.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-semibold">{user.name}</div>
                          <div className="text-xs text-muted-foreground">{user.email}</div>
                        </div>
                      </div>
                      <div className="mt-3 space-y-1">
                        {[
                          { icon: UserIcon, label: "My Profile", to: "/profile" },
                          { icon: Package, label: "Orders", to: "/orders" },
                          { icon: Heart, label: "Wishlist", to: "/wishlist" },
                          { icon: Settings, label: "Settings", to: "/settings" },
                        ].map((item, i) => (
                          <Link
                            key={i}
                            to={item.to}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 px-2 py-2 text-sm text-foreground hover:bg-muted rounded-lg transition"
                          >
                            <item.icon className="h-4 w-4" />
                            {item.label}
                          </Link>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          handleLogout();
                          setOpen(false);
                        }}
                        className="mt-2 flex w-full items-center gap-3 px-2 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg transition"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  ) : (
                    <div className="px-4 space-y-2">
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Account
                      </div>
                      <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-3 text-sm font-semibold text-background"
                      >
                        Login
                      </button>
                      <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold hover:bg-muted"
                      >
                        Sign Up
                      </button>
                    </div>
                  )}
                </div>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
