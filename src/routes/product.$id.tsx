import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Minus, Plus, RefreshCw, ShieldCheck, ShoppingBag, Star, Truck } from "lucide-react";
import { getProduct, getRelated, type Product } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { useShop } from "@/store/shop-store";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — NovaMart` },
          { name: "description", content: loaderData.product.description },
          { property: "og:title", content: `${loaderData.product.name} — NovaMart` },
          { property: "og:description", content: loaderData.product.description },
          { property: "og:image", content: loaderData.product.image },
          { name: "twitter:image", content: loaderData.product.image },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="grid place-items-center py-32 text-center">
      <h1 className="text-3xl font-black">Product not found</h1>
      <Link to="/shop" className="mt-4 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background">
        Back to shop
      </Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const related = getRelated(product);
  const { addToCart, toggleWishlist, inWishlist } = useShop();
  const [activeImage, setActiveImage] = useState(product.image);
  const [activeImageError, setActiveImageError] = useState(false);
  const [galleryErrors, setGalleryErrors] = useState<Record<number, boolean>>({});
  const [color, setColor] = useState(product.colors[0]?.name);
  const [size, setSize] = useState(product.sizes?.[2] ?? product.sizes?.[0]);
  const [qty, setQty] = useState(1);

  const liked = inWishlist(product.id);
  const off =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const allImages = [product.image, ...product.gallery];
  const validImages = allImages.filter((_, i) => !galleryErrors[i]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Shop", to: "/shop" }, { label: product.category, to: "/shop" }, { label: product.name }]} />

      <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col gap-4">
          {!activeImageError && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="relative aspect-square overflow-hidden rounded-[2rem] bg-muted shadow-card"
            >
              <img
                src={activeImage}
                alt={product.name}
                className="size-full object-cover"
                onError={() => setActiveImageError(true)}
              />
              {off > 0 && (
                <span className="absolute left-5 top-5 rounded-full bg-sale px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-sale-foreground">
                  -{off}% off
                </span>
              )}
            </motion.div>
          )}
          {validImages.length > 0 && (
            <div className="grid grid-cols-4 gap-3">
              {allImages.slice(0, 4).map((src, i) => (
                !galleryErrors[i] && (
                  <button
                    key={i}
                    onClick={() => {
                      setActiveImage(src);
                      setActiveImageError(false);
                    }}
                    className={cn(
                      "aspect-square overflow-hidden rounded-2xl bg-muted ring-2 transition",
                      activeImage === src ? "ring-foreground" : "ring-transparent hover:ring-border",
                    )}
                  >
                    <img
                      src={src}
                      alt={`${product.name} view ${i + 1}`}
                      loading="lazy"
                      className="size-full object-cover"
                      onError={() => {
                        setGalleryErrors(prev => ({ ...prev, [i]: true }));
                        if (activeImage === src) {
                          const nextValid = allImages.find((_, idx) => idx !== i && !galleryErrors[idx]);
                          if (nextValid) setActiveImage(nextValid);
                          else setActiveImageError(true);
                        }
                      }}
                    />
                  </button>
                )
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{product.brand}</div>
          <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight sm:text-5xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-4 w-4",
                    i < Math.round(product.rating) ? "fill-foreground text-foreground" : "text-muted-foreground/40",
                  )}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {product.rating} · {product.reviews} reviews
            </span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-4xl font-black">${product.price}</span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">${product.originalPrice}</span>
            )}
            {off > 0 && <span className="text-sm font-semibold text-success">You save ${product.originalPrice! - product.price}</span>}
          </div>

          <p className="mt-6 text-base leading-relaxed text-muted-foreground">{product.description}</p>

          {product.colors.length > 0 && (
            <div className="mt-8">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                Color: <span className="text-muted-foreground">{color}</span>
              </div>
              <div className="flex gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    aria-label={c.name}
                    className={cn(
                      "h-10 w-10 rounded-full border-2 transition",
                      color === c.name ? "border-foreground scale-110" : "border-border hover:border-foreground/40",
                    )}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-7">
              <div className="mb-3 flex items-center justify-between text-sm font-semibold">
                Size <button className="text-xs text-muted-foreground underline">Size guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={cn(
                      "min-w-14 rounded-full border px-4 py-2.5 text-sm font-semibold transition",
                      size === s ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <div className="flex items-center rounded-full border border-border">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                aria-label="Decrease"
                className="grid h-14 w-14 place-items-center rounded-full hover:bg-muted"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-base font-bold tabular-nums">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                aria-label="Increase"
                className="grid h-14 w-14 place-items-center rounded-full hover:bg-muted"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={() => addToCart(product.id, { qty, color, size })}
              disabled={!product.inStock}
              className="flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-foreground text-sm font-bold text-background transition hover:bg-foreground/90 disabled:opacity-50"
            >
              <ShoppingBag className="h-4 w-4" />
              {product.inStock ? "Add to cart" : "Sold out"}
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label="Wishlist"
              className={cn(
                "grid h-14 w-14 place-items-center rounded-full border border-border transition hover:border-foreground",
                liked && "border-sale bg-sale/5",
              )}
            >
              <Heart className={cn("h-5 w-5", liked && "fill-sale text-sale")} />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-border pt-6">
            {[
              { icon: Truck, label: "Free shipping" },
              { icon: RefreshCw, label: "30-day returns" },
              { icon: ShieldCheck, label: "2-year warranty" },
            ].map((p) => (
              <div key={p.label} className="flex flex-col items-center gap-1.5 text-center text-xs font-semibold text-muted-foreground">
                <p.icon className="h-5 w-5 text-foreground" />
                {p.label}
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-border p-6">
            <div className="text-sm font-bold uppercase tracking-wider">Specifications</div>
            <dl className="mt-4 grid grid-cols-1 gap-y-3 sm:grid-cols-2 sm:gap-x-6">
              {product.specs.map((s) => (
                <div key={s.label} className="flex items-baseline justify-between gap-3 border-b border-dashed border-border py-1.5">
                  <dt className="text-sm text-muted-foreground">{s.label}</dt>
                  <dd className="text-sm font-semibold">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <div className="mb-8">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">You may also like</div>
            <h2 className="mt-2 text-3xl font-black tracking-tight">Related products</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
