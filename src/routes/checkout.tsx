import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CreditCard, Lock, Package, Sparkles, Truck } from "lucide-react";
import { useShop } from "@/store/shop-store";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — NovaMart" },
      { name: "description", content: "Securely complete your NovaMart order with our fast, encrypted checkout." },
    ],
  }),
  component: CheckoutPage,
});

const steps = ["Shipping", "Delivery", "Payment"] as const;

function CheckoutPage() {
  const { resolvedCart, cartSubtotal, clearCart } = useShop();
  const [step, setStep] = useState(0);
  const [delivery, setDelivery] = useState<"standard" | "express" | "overnight">("standard");
  const [payment, setPayment] = useState<"card" | "paypal" | "apple">("card");
  const [placed, setPlaced] = useState(false);

  const shippingCost = { standard: cartSubtotal > 75 ? 0 : 8.99, express: 14.99, overnight: 24.99 }[delivery];
  const tax = +(cartSubtotal * 0.08).toFixed(2);
  const total = +(cartSubtotal + shippingCost + tax).toFixed(2);

  if (placed) return <SuccessScreen total={total} />;
  if (resolvedCart.length === 0)
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-black">Your cart is empty</h1>
        <Link to="/shop" className="mt-6 inline-flex rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background">
          Start shopping
        </Link>
      </div>
    );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
      <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">Checkout</h1>

      <div className="mt-8 flex items-center gap-2 text-sm">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={cn(
                "grid h-8 w-8 place-items-center rounded-full text-xs font-bold transition",
                i <= step ? "bg-foreground text-background" : "bg-muted text-muted-foreground",
              )}
            >
              {i < step ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span className={cn("font-semibold", i === step ? "text-foreground" : "text-muted-foreground")}>{s}</span>
            {i < steps.length - 1 && <div className={cn("h-px w-8 sm:w-16", i < step ? "bg-foreground" : "bg-border")} />}
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.section key="shipping" {...fade} className="rounded-3xl border border-border bg-background p-6 sm:p-8">
                <h2 className="text-xl font-bold">Shipping information</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field label="First name" placeholder="Alex" required />
                  <Field label="Last name" placeholder="Morgan" required />
                  <Field label="Email" type="email" placeholder="you@example.com" required className="sm:col-span-2" />
                  <Field label="Phone" type="tel" placeholder="+1 555 123 4567" required />
                  <Field label="Country" placeholder="United States" required />
                  <Field label="Address" placeholder="123 Market Street" required className="sm:col-span-2" />
                  <Field label="City" placeholder="San Francisco" required />
                  <Field label="ZIP code" placeholder="94103" required />
                </div>
                <label className="mt-5 flex items-center gap-2 text-sm">
                  <input type="checkbox" defaultChecked className="h-4 w-4 accent-foreground" />
                  Billing same as shipping
                </label>
              </motion.section>
            )}

            {step === 1 && (
              <motion.section key="delivery" {...fade} className="rounded-3xl border border-border bg-background p-6 sm:p-8">
                <h2 className="text-xl font-bold">Delivery method</h2>
                <div className="mt-6 flex flex-col gap-3">
                  {[
                    { id: "standard", icon: Truck, label: "Standard", desc: "5–7 business days", price: cartSubtotal > 75 ? "Free" : "$8.99" },
                    { id: "express", icon: Package, label: "Express", desc: "2–3 business days", price: "$14.99" },
                    { id: "overnight", icon: Sparkles, label: "Overnight", desc: "Next business day", price: "$24.99" },
                  ].map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setDelivery(d.id as typeof delivery)}
                      className={cn(
                        "flex items-center gap-4 rounded-2xl border-2 p-4 text-left transition",
                        delivery === d.id ? "border-foreground bg-muted" : "border-border hover:border-foreground/40",
                      )}
                    >
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-background">
                        <d.icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-bold">{d.label}</div>
                        <div className="text-xs text-muted-foreground">{d.desc}</div>
                      </div>
                      <div className="text-sm font-bold">{d.price}</div>
                    </button>
                  ))}
                </div>
              </motion.section>
            )}

            {step === 2 && (
              <motion.section key="payment" {...fade} className="rounded-3xl border border-border bg-background p-6 sm:p-8">
                <h2 className="text-xl font-bold">Payment</h2>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[
                    { id: "card", label: "Card" },
                    { id: "paypal", label: "PayPal" },
                    { id: "apple", label: "Apple Pay" },
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPayment(p.id as typeof payment)}
                      className={cn(
                        "rounded-2xl border-2 py-4 text-sm font-semibold transition",
                        payment === p.id ? "border-foreground bg-muted" : "border-border hover:border-foreground/40",
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                {payment === "card" && (
                  <div className="mt-6 grid gap-4">
                    <Field label="Card number" placeholder="4242 4242 4242 4242" />
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="Expiry" placeholder="MM / YY" />
                      <Field label="CVC" placeholder="123" />
                    </div>
                    <Field label="Name on card" placeholder="Alex Morgan" />
                  </div>
                )}
                {payment !== "card" && (
                  <div className="mt-6 rounded-2xl bg-muted p-6 text-center text-sm text-muted-foreground">
                    You'll be redirected to complete payment securely.
                  </div>
                )}

                <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
                  <Lock className="h-3.5 w-3.5" /> Your payment information is encrypted end-to-end.
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          <div className="mt-6 flex justify-between gap-3">
            {step > 0 && (
              <button
                onClick={() => setStep(step - 1)}
                className="rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-muted"
              >
                Back
              </button>
            )}
            <button
              onClick={() => (step < 2 ? setStep(step + 1) : (clearCart(), setPlaced(true)))}
              className="ml-auto flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-sm font-bold text-background transition hover:bg-foreground/90"
            >
              {step < 2 ? "Continue" : (
                <>
                  <CreditCard className="h-4 w-4" /> Place order · ${total.toFixed(2)}
                </>
              )}
            </button>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <div className="rounded-3xl border border-border bg-background p-6 shadow-card">
            <h2 className="text-base font-bold">Your order ({resolvedCart.length})</h2>
            <ul className="mt-4 flex flex-col gap-3 max-h-72 overflow-y-auto pr-1">
              {resolvedCart.map((item) => (
                <li key={`${item.id}-${item.color}-${item.size}`} className="flex gap-3">
                  <div className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-xl bg-muted">
                    <img src={item.product.image} alt={item.product.name} className="size-full object-cover" />
                    <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-foreground px-1 text-[10px] font-bold text-background">
                      {item.qty}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="line-clamp-2 text-xs font-semibold">{item.product.name}</div>
                    {item.color && <div className="text-[11px] text-muted-foreground">{item.color}{item.size ? ` · ${item.size}` : ""}</div>}
                  </div>
                  <div className="text-sm font-bold">${(item.product.price * item.qty).toFixed(2)}</div>
                </li>
              ))}
            </ul>
            <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="font-semibold">${cartSubtotal.toFixed(2)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd className="font-semibold">{shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Tax</dt><dd className="font-semibold">${tax.toFixed(2)}</dd></div>
            </dl>
            <div className="mt-3 flex items-baseline justify-between border-t border-border pt-3">
              <span className="text-sm font-semibold">Total</span>
              <span className="text-2xl font-black">${total.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

const fade = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.3 },
};

function Field({ label, className, ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      <input
        {...rest}
        className="h-12 rounded-2xl border border-border bg-background px-4 text-sm focus:border-foreground focus:outline-none"
      />
    </label>
  );
}

function SuccessScreen({ total }: { total: number }) {
  return (
    <div className="mx-auto grid max-w-2xl place-items-center px-4 py-24 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", damping: 12, stiffness: 200 }}
        className="grid h-24 w-24 place-items-center rounded-full gradient-brand text-white shadow-elevated"
      >
        <Check className="h-12 w-12" strokeWidth={3} />
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-8 text-4xl font-black sm:text-5xl">
        Order placed!
      </motion.h1>
      <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-3 max-w-md text-muted-foreground">
        Thanks for shopping with NovaMart. We've emailed your receipt and order number. Your total was{" "}
        <span className="font-bold text-foreground">${total.toFixed(2)}</span>.
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/shop" className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background">
          Keep shopping
        </Link>
        <Link to="/" className="rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-muted">
          Back to home
        </Link>
      </motion.div>
    </div>
  );
}
