import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { useShop } from "@/store/shop-store";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { toast } from "sonner";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — NovaMart" },
      { name: "description", content: "Review the items in your NovaMart shopping cart and proceed to checkout." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { resolvedCart, updateQty, removeFromCart, cartSubtotal, clearCart } = useShop();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const shipping = cartSubtotal > 75 ? 0 : cartSubtotal > 0 ? 8.99 : 0;
  const tax = +(cartSubtotal * 0.08).toFixed(2);
  const total = +(cartSubtotal + shipping + tax - discount).toFixed(2);

  const applyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === "NOVA10") {
      setDiscount(+(cartSubtotal * 0.1).toFixed(2));
      toast.success("Coupon applied — 10% off");
    } else {
      toast.error("Invalid coupon code");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Cart" }]} />
      <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">Your cart</h1>

      {resolvedCart.length === 0 ? (
        <div className="mt-12 grid place-items-center rounded-[2rem] border border-dashed border-border py-24 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-muted">
            <ShoppingBag className="h-7 w-7 text-muted-foreground" />
          </div>
          <h2 className="mt-5 text-2xl font-bold">Your cart is empty</h2>
          <p className="mt-2 text-sm text-muted-foreground">Discover beautiful products to add to your cart.</p>
          <Link to="/shop" className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background">
            Continue shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
          <div className="flex flex-col gap-4">
            <AnimatePresence initial={false}>
              {resolvedCart.map((item) => (
                <motion.div
                  key={`${item.id}-${item.color}-${item.size}`}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  className="flex gap-4 rounded-3xl border border-border p-4 sm:gap-6 sm:p-5"
                >
                  <Link
                    to="/product/$id"
                    params={{ id: item.id }}
                    className="aspect-square w-24 shrink-0 overflow-hidden rounded-2xl bg-muted sm:w-32"
                  >
                    <img src={item.product.image} alt={item.product.name} className="size-full object-cover" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          {item.product.brand}
                        </div>
                        <Link
                          to="/product/$id"
                          params={{ id: item.id }}
                          className="line-clamp-2 text-base font-bold hover:underline sm:text-lg"
                        >
                          {item.product.name}
                        </Link>
                        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                          {item.color && <span>Color: {item.color}</span>}
                          {item.size && <span>Size: {item.size}</span>}
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove"
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-sale"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                      <div className="flex items-center rounded-full border border-border">
                        <button onClick={() => updateQty(item.id, item.qty - 1)} aria-label="Decrease" className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted">
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold tabular-nums">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, item.qty + 1)} aria-label="Increase" className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted">
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="text-right">
                        <div className="text-base font-bold sm:text-lg">${(item.product.price * item.qty).toFixed(2)}</div>
                        {item.qty > 1 && <div className="text-xs text-muted-foreground">${item.product.price} each</div>}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <div className="flex justify-between pt-2">
              <Link to="/shop" className="text-sm font-semibold text-muted-foreground hover:text-foreground">
                ← Continue shopping
              </Link>
              <button onClick={clearCart} className="text-sm font-semibold text-muted-foreground hover:text-sale">
                Clear cart
              </button>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-3xl border border-border bg-background p-6 shadow-card">
              <h2 className="text-lg font-bold">Order summary</h2>

              <form onSubmit={applyCoupon} className="mt-5 flex gap-2">
                <div className="flex h-12 flex-1 items-center gap-2 rounded-full bg-muted px-4">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                  <input
                    placeholder="Coupon code (try NOVA10)"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    className="w-full bg-transparent text-sm focus:outline-none"
                  />
                </div>
                <button className="rounded-full bg-foreground px-5 text-sm font-semibold text-background">Apply</button>
              </form>

              <dl className="mt-6 space-y-2.5 text-sm">
                <Row label="Subtotal" value={`$${cartSubtotal.toFixed(2)}`} />
                <Row label="Shipping" value={shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`} />
                <Row label="Estimated tax" value={`$${tax.toFixed(2)}`} />
                {discount > 0 && <Row label="Discount" value={`-$${discount.toFixed(2)}`} positive />}
              </dl>
              <div className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
                <span className="text-sm font-semibold">Total</span>
                <span className="text-2xl font-black">${total.toFixed(2)}</span>
              </div>

              <Link
                to="/checkout"
                className="mt-6 flex h-14 items-center justify-center gap-2 rounded-full bg-foreground text-sm font-bold text-background transition hover:bg-foreground/90"
              >
                Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Free shipping on orders over $75 · Secure checkout
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function Row({ label, value, positive }: { label: string; value: string; positive?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className={positive ? "font-semibold text-success" : "font-semibold"}>{value}</dd>
    </div>
  );
}
