import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useShop } from "@/store/shop-store";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

interface Props {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: Props) {
  const { toggleWishlist, inWishlist, addToCart } = useShop();
  const liked = inWishlist(product.id);
  const [imageError, setImageError] = useState(false);
  const off =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.3), ease: [0.2, 0.8, 0.2, 1] }}
      className="group relative flex flex-col"
    >
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="relative block overflow-hidden rounded-3xl bg-muted shadow-card hover-lift"
      >
        {!imageError && (
          <div className="aspect-[4/5] w-full overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              width={600}
              height={750}
              className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              onError={() => setImageError(true)}
            />
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1.5">
            {product.isNew && (
              <span className="rounded-full bg-foreground px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-background">
                New
              </span>
            )}
            {off > 0 && (
              <span className="rounded-full bg-sale px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-sale-foreground">
                -{off}%
              </span>
            )}
            {!product.inStock && (
              <span className="rounded-full bg-foreground/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-background">
                Sold out
              </span>
            )}
          </div>
          <button
            type="button"
            aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            className="pointer-events-auto grid h-10 w-10 place-items-center rounded-full glass shadow-card transition hover:scale-105"
          >
            <Heart
              className={cn("h-4 w-4 transition", liked ? "fill-sale text-sale" : "text-foreground")}
            />
          </button>
        </div>

        <div className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            disabled={!product.inStock}
            onClick={(e) => {
              e.preventDefault();
              addToCart(product.id);
            }}
            className="pointer-events-auto flex w-full items-center justify-center gap-2 rounded-full bg-foreground py-3 text-sm font-semibold text-background shadow-elevated transition hover:bg-foreground/90 disabled:opacity-50"
          >
            <ShoppingBag className="h-4 w-4" />
            {product.inStock ? "Quick add" : "Sold out"}
          </button>
        </div>
      </Link>

      <div className="mt-4 flex flex-col gap-1.5 px-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {product.brand}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-3 w-3 fill-foreground text-foreground" />
            {product.rating}
          </span>
        </div>
        <Link
          to="/product/$id"
          params={{ id: product.id }}
          className="line-clamp-1 text-base font-semibold text-foreground hover:underline"
        >
          {product.name}
        </Link>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-base font-bold text-foreground">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
