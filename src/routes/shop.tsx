import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, Grid3x3, LayoutList, Search, SlidersHorizontal, Star, X } from "lucide-react";
import { z } from "zod";
import { products, categoryNames, brands, type Category } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { Breadcrumbs } from "@/components/breadcrumbs";

const searchSchema = z.object({
  category: z.enum(["Electronics", "Fashion", "Shoes", "Accessories", "Home Decor"]).optional(),
  q: z.string().optional(),
});

export const Route = createFileRoute("/shop")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Shop — NovaMart" },
      { name: "description", content: "Browse all NovaMart products with filters for category, brand, price and rating." },
      { property: "og:title", content: "Shop — NovaMart" },
      { property: "og:description", content: "Browse premium products across electronics, fashion, shoes and home." },
    ],
  }),
  component: ShopPage,
});

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "new", label: "Newest" },
  { value: "price-asc", label: "Price: Low to high" },
  { value: "price-desc", label: "Price: High to low" },
  { value: "rating", label: "Best rated" },
] as const;

function ShopPage() {
  const search = Route.useSearch();
  const [q, setQ] = useState(search.q ?? "");
  const [category, setCategory] = useState<Category | "all">(search.category ?? "all");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [price, setPrice] = useState<[number, number]>([0, 2000]);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState<(typeof sortOptions)[number]["value"]>("featured");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [drawer, setDrawer] = useState(false);

  const filtered = useMemo(() => {
    let list = products.slice();
    if (category !== "all") list = list.filter((p) => p.category === category);
    if (selectedBrands.length) list = list.filter((p) => selectedBrands.includes(p.brand));
    if (q.trim()) {
      const t = q.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(t) ||
          p.brand.toLowerCase().includes(t) ||
          p.description.toLowerCase().includes(t),
      );
    }
    list = list.filter((p) => p.price >= price[0] && p.price <= price[1] && p.rating >= minRating);
    switch (sort) {
      case "new":
        list.sort((a, b) => Number(b.isNew ?? 0) - Number(a.isNew ?? 0));
        break;
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
    }
    return list;
  }, [category, selectedBrands, q, price, minRating, sort]);

  const resetFilters = () => {
    setCategory("all");
    setSelectedBrands([]);
    setPrice([0, 2000]);
    setMinRating(0);
    setQ("");
  };

  const FiltersPanel = (
    <div className="flex flex-col gap-7">
      <div>
        <div className="mb-3 text-sm font-bold uppercase tracking-wider">Category</div>
        <div className="flex flex-wrap gap-2">
          {(["all", ...categoryNames] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                category === c ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"
              }`}
            >
              {c === "all" ? "All" : c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-3 text-sm font-bold uppercase tracking-wider">Brand</div>
        <div className="flex flex-col gap-2">
          {brands.map((b) => (
            <label key={b} className="flex cursor-pointer items-center gap-2.5 text-sm">
              <input
                type="checkbox"
                checked={selectedBrands.includes(b)}
                onChange={(e) =>
                  setSelectedBrands((prev) => (e.target.checked ? [...prev, b] : prev.filter((x) => x !== b)))
                }
                className="h-4 w-4 rounded border-border accent-foreground"
              />
              {b}
            </label>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between text-sm">
          <span className="font-bold uppercase tracking-wider">Price</span>
          <span className="font-semibold text-muted-foreground">
            ${price[0]} – ${price[1]}
          </span>
        </div>
        <div className="flex flex-col gap-3">
          <input
            type="range"
            min={0}
            max={2000}
            step={10}
            value={price[1]}
            onChange={(e) => setPrice([price[0], Number(e.target.value)])}
            className="accent-foreground"
          />
        </div>
      </div>

      <div>
        <div className="mb-3 text-sm font-bold uppercase tracking-wider">Rating</div>
        <div className="flex flex-col gap-2">
          {[4, 3, 2, 0].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition ${
                minRating === r ? "bg-muted font-semibold" : "hover:bg-muted"
              }`}
            >
              {r === 0 ? (
                "All ratings"
              ) : (
                <>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-3.5 w-3.5 ${i < r ? "fill-foreground text-foreground" : "text-muted-foreground/40"}`} />
                  ))}
                  <span>& up</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      <button onClick={resetFilters} className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:bg-muted">
        Reset filters
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Shop" }]} />

      <div className="mt-6 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">Shop everything</h1>
          <p className="mt-2 text-muted-foreground">{filtered.length} curated products — handpicked for you.</p>
        </div>
        <div className="flex w-full flex-wrap items-center gap-3 lg:w-auto">
          <div className="flex h-12 flex-1 items-center gap-2 rounded-full bg-muted px-5 lg:w-80 lg:flex-none">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-transparent text-sm focus:outline-none"
            />
            {q && (
              <button onClick={() => setQ("")} aria-label="Clear" className="text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="h-12 rounded-full border border-border bg-background px-4 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-foreground/10"
          >
            {sortOptions.map((s) => (
              <option key={s.value} value={s.value}>Sort: {s.label}</option>
            ))}
          </select>
          <div className="hidden h-12 items-center gap-1 rounded-full border border-border p-1 md:flex">
            <button
              aria-label="Grid view"
              onClick={() => setView("grid")}
              className={`grid h-10 w-10 place-items-center rounded-full transition ${view === "grid" ? "bg-foreground text-background" : "hover:bg-muted"}`}
            >
              <Grid3x3 className="h-4 w-4" />
            </button>
            <button
              aria-label="List view"
              onClick={() => setView("list")}
              className={`grid h-10 w-10 place-items-center rounded-full transition ${view === "list" ? "bg-foreground text-background" : "hover:bg-muted"}`}
            >
              <LayoutList className="h-4 w-4" />
            </button>
          </div>
          <button
            onClick={() => setDrawer(true)}
            className="flex h-12 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold lg:hidden"
          >
            <Filter className="h-4 w-4" />
            Filters
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <div className="mb-4 flex items-center gap-2 text-sm font-bold">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </div>
            {FiltersPanel}
          </div>
        </aside>

        <div>
          {filtered.length === 0 ? (
            <div className="grid place-items-center rounded-3xl border border-dashed border-border py-24 text-center">
              <div className="text-lg font-bold">No products found</div>
              <p className="mt-1 text-sm text-muted-foreground">Try adjusting your filters or search query.</p>
              <button onClick={resetFilters} className="mt-4 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background">
                Reset filters
              </button>
            </div>
          ) : view === "grid" ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {filtered.map((p) => (
                <Link
                  key={p.id}
                  to="/product/$id"
                  params={{ id: p.id }}
                  className="group flex gap-5 rounded-3xl border border-border p-4 transition hover:border-foreground hover:shadow-card"
                >
                  <div className="aspect-square w-32 shrink-0 overflow-hidden rounded-2xl bg-muted sm:w-44">
                    <img src={p.image} alt={p.name} loading="lazy" className="size-full object-cover transition group-hover:scale-105" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{p.brand}</div>
                    <div className="text-base font-bold sm:text-lg">{p.name}</div>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
                    <div className="mt-auto flex items-baseline gap-3 pt-3">
                      <span className="text-xl font-black">${p.price}</span>
                      {p.originalPrice && <span className="text-sm text-muted-foreground line-through">${p.originalPrice}</span>}
                      <span className="ml-auto flex items-center gap-1 text-sm">
                        <Star className="h-3.5 w-3.5 fill-foreground" />
                        {p.rating}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {drawer && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawer(false)}
              className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 right-0 z-50 flex w-80 max-w-[90vw] flex-col overflow-y-auto bg-background p-6 lg:hidden"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="text-lg font-bold">Filters</div>
                <button onClick={() => setDrawer(false)} aria-label="Close filters" className="grid h-10 w-10 place-items-center rounded-full hover:bg-muted">
                  <X className="h-5 w-5" />
                </button>
              </div>
              {FiltersPanel}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
