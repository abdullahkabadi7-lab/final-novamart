import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useShop } from "@/store/shop-store";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { products } from "@/data/products";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Wishlist — NovaMart" },
      { name: "description", content: "Your saved NovaMart products in one place." },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useShop();
  const items = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Wishlist" }]} />
      <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">Your wishlist</h1>
      <p className="mt-2 text-muted-foreground">
        {items.length} {items.length === 1 ? "item" : "items"} saved
      </p>

      {items.length === 0 ? (
        <div className="mt-12 grid place-items-center rounded-[2rem] border border-dashed border-border py-24 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-muted">
            <Heart className="h-7 w-7 text-muted-foreground" />
          </div>
          <h2 className="mt-5 text-2xl font-bold">No favourites yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">Tap the heart on any product to save it for later.</p>
          <Link to="/shop" className="mt-6 inline-flex rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {items.map((p) => (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-card"
              >
                <Link to="/product/$id" params={{ id: p.id }} className="relative block aspect-[4/3] overflow-hidden bg-muted">
                  <img src={p.image} alt={p.name} loading="lazy" className="size-full object-cover transition group-hover:scale-105" />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{p.brand}</div>
                  <Link to="/product/$id" params={{ id: p.id }} className="mt-1 line-clamp-1 text-base font-bold hover:underline">
                    {p.name}
                  </Link>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-lg font-black">${p.price}</span>
                    {p.originalPrice && <span className="text-sm text-muted-foreground line-through">${p.originalPrice}</span>}
                  </div>
                  <div className="mt-5 flex gap-2">
                    <button
                      onClick={() => addToCart(p.id)}
                      disabled={!p.inStock}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-foreground py-2.5 text-sm font-semibold text-background disabled:opacity-50"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      {p.inStock ? "Add to cart" : "Sold out"}
                    </button>
                    <button
                      onClick={() => toggleWishlist(p.id)}
                      aria-label="Remove from wishlist"
                      className="grid h-11 w-11 place-items-center rounded-full border border-border text-muted-foreground hover:border-sale hover:text-sale"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
