import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star, Truck, ShieldCheck, RefreshCw, Headphones } from "lucide-react";
import { useEffect, useState } from "react";
import { products, categories } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import heroImage from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NovaMart — Premium Online Shopping" },
      {
        name: "description",
        content:
          "Discover curated electronics, fashion, shoes, accessories and home decor. Free shipping over $75 and free 30-day returns.",
      },
      { property: "og:title", content: "NovaMart — Premium Online Shopping" },
      {
        property: "og:description",
        content: "Curated premium goods. Free shipping over $75. Free 30-day returns.",
      },
    ],
  }),
  component: HomePage,
});

const featured = products.slice(0, 4);
const trending = products.slice(2, 10);
const newArrivals = products.filter((p) => p.isNew).slice(0, 6);

function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Marquee />
      <Categories />
      <FeaturedCollection />
      <FlashSale />
      <Trending />
      <NewArrivals />
      <Reviews />
      <Perks />
      <Newsletter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-dark text-dark-foreground">
      <div className="absolute inset-0 -z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,oklch(0.55_0.26_296/0.35),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,oklch(0.55_0.22_264/0.3),transparent_55%)]" />
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:py-28 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="flex flex-col items-start"
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            Season Drop · 2026
          </span>
          <h1 className="text-balance text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Modern goods,
            <br />
            <span className="gradient-text">extraordinary</span> living.
          </h1>
          <p className="mt-6 max-w-md text-base text-dark-foreground/70 sm:text-lg">
            Discover a thoughtfully curated edit of electronics, fashion and home — chosen for design,
            built to last.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-[oklch(0.18_0.04_265)] shadow-elevated transition hover:scale-[1.02]"
            >
              Shop the edit
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/shop"
              search={{ category: "Electronics" as const }}
              className="rounded-full border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Browse electronics
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <Stat value="40k+" label="Happy customers" />
            <Stat value="4.9★" label="Avg. rating" />
            <Stat value="120+" label="Brands" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative"
        >
          <div className="relative aspect-[5/6] overflow-hidden rounded-[2.5rem] border border-white/10 shadow-elevated">
            <img
              src={heroImage}
              alt="A curated selection of premium NovaMart products"
              width={1600}
              height={1100}
              className="size-full object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="absolute -bottom-6 -left-6 flex items-center gap-3 rounded-2xl glass p-4 text-foreground shadow-elevated"
          >
            <div className="grid h-12 w-12 place-items-center rounded-xl gradient-brand text-white">
              <Star className="h-5 w-5 fill-white" />
            </div>
            <div>
              <div className="text-sm font-bold">4.9 / 5.0</div>
              <div className="text-xs text-muted-foreground">From 12,480 reviews</div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute -right-4 top-10 rounded-2xl glass px-4 py-3 text-foreground shadow-elevated"
          >
            <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Free shipping
            </div>
            <div className="text-sm font-bold">Orders over $75</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-2xl font-black sm:text-3xl">{value}</div>
      <div className="mt-1 text-xs text-dark-foreground/60">{label}</div>
    </div>
  );
}

function Marquee() {
  const items = ["Free shipping over $75", "30-day free returns", "Carbon-neutral delivery", "Hand-picked by curators", "Member-only drops"];
  return (
    <div className="border-y border-border bg-muted">
      <div className="flex overflow-hidden">
        <div className="flex shrink-0 animate-[marquee_30s_linear_infinite] gap-12 py-3 pr-12">
          {[...items, ...items, ...items].map((t, i) => (
            <span key={i} className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              <span className="h-1 w-1 rounded-full bg-foreground/30" />
              {t}
            </span>
          ))}
        </div>
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
    </div>
  );
}

function SectionHeader({ eyebrow, title, link }: { eyebrow: string; title: string; link?: { to: string; label: string } }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</div>
        <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
      </div>
      {link && (
        <Link to={link.to} className="group flex items-center gap-1.5 text-sm font-semibold hover:text-primary">
          {link.label}
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader eyebrow="Browse" title="Shop by category" link={{ to: "/shop", label: "All categories" }} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {categories.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <Link
              to="/shop"
              search={{ category: c.name }}
              className="group relative block aspect-[3/4] overflow-hidden rounded-3xl bg-muted shadow-card hover-lift"
            >
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-background">
                <div className="text-lg font-bold">{c.name}</div>
                <div className="text-xs opacity-80">{c.count}+ items</div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function FeaturedCollection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader eyebrow="Featured" title="The Editor's selection" link={{ to: "/shop", label: "Shop all" }} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function FlashSale() {
  const [time, setTime] = useState({ h: 5, m: 42, s: 18 });
  useEffect(() => {
    const t = setInterval(() => {
      setTime((p) => {
        let { h, m, s } = p;
        s -= 1;
        if (s < 0) { s = 59; m -= 1; }
        if (m < 0) { m = 59; h -= 1; }
        if (h < 0) { h = 23; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-dark p-8 text-dark-foreground shadow-elevated sm:p-12">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-secondary/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-primary/40 blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-sale px-3 py-1 text-xs font-bold uppercase tracking-wider text-sale-foreground">
              Flash Sale
            </span>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              Up to <span className="gradient-text">40% off</span> selected favourites
            </h2>
            <p className="mt-3 max-w-md text-dark-foreground/70">
              A limited 24-hour drop on best-sellers across every category. Hurry, when they're gone — they're gone.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { label: "Hours", v: pad(time.h) },
                { label: "Min", v: pad(time.m) },
                { label: "Sec", v: pad(time.s) },
              ].map((t) => (
                <div key={t.label} className="grid w-20 place-items-center rounded-2xl border border-white/15 bg-white/5 py-3 backdrop-blur">
                  <div className="text-2xl font-black tabular-nums">{t.v}</div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-dark-foreground/60">{t.label}</div>
                </div>
              ))}
            </div>
            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[oklch(0.18_0.04_265)] transition hover:scale-[1.02]"
            >
              Shop the sale
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {products.filter((p) => p.originalPrice).slice(0, 4).map((p) => (
              <Link
                key={p.id}
                to="/product/$id"
                params={{ id: p.id }}
                className="group block overflow-hidden rounded-2xl bg-white/5"
              >
                <div className="aspect-square overflow-hidden">
                  <img src={p.image} alt={p.name} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-3">
                  <div className="line-clamp-1 text-sm font-semibold">{p.name}</div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-sm font-bold">${p.price}</span>
                    <span className="text-xs text-dark-foreground/50 line-through">${p.originalPrice}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Trending() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader eyebrow="Right now" title="Trending products" link={{ to: "/shop", label: "Shop all" }} />
      <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 no-scrollbar md:grid md:snap-none md:grid-cols-4 md:gap-6 md:overflow-visible">
        {trending.map((p, i) => (
          <div key={p.id} className="w-[78vw] shrink-0 snap-start sm:w-[42vw] md:w-auto">
            <ProductCard product={p} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}

function NewArrivals() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader eyebrow="Just landed" title="New arrivals" link={{ to: "/shop", label: "See all" }} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {newArrivals.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}

const reviews = [
  { name: "Amelia Chen", role: "Verified buyer", text: "Packaging is gorgeous, delivery was lightning fast, and the linen overshirt fits perfectly. NovaMart has become my go-to.", rating: 5 },
  { name: "Diego Rivera", role: "Verified buyer", text: "The Aura Pro headphones sound incredible — easily on par with brands twice the price. Customer service is excellent too.", rating: 5 },
  { name: "Priya Shah", role: "Verified buyer", text: "Love the curation. Every category feels intentional, like someone with great taste actually picked the products.", rating: 5 },
];

function Reviews() {
  return (
    <section className="bg-muted py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="What customers say" title="Loved by 40,000+ shoppers" />
        <div className="grid gap-6 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-3xl bg-background p-8 shadow-card"
            >
              <div className="flex gap-1 text-foreground">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-base leading-relaxed text-foreground">"{r.text}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full gradient-brand text-sm font-bold text-white">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const perks = [
  { icon: Truck, title: "Free shipping", desc: "On orders over $75 worldwide" },
  { icon: RefreshCw, title: "30-day returns", desc: "Easy and free returns" },
  { icon: ShieldCheck, title: "Secure checkout", desc: "256-bit SSL encryption" },
  { icon: Headphones, title: "24/7 support", desc: "We're here whenever you need us" },
];

function Perks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {perks.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="rounded-3xl border border-border p-6 transition hover:border-primary hover:shadow-card"
          >
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-muted">
              <p.icon className="h-5 w-5 text-primary" />
            </div>
            <div className="mt-4 text-base font-bold">{p.title}</div>
            <div className="mt-1 text-sm text-muted-foreground">{p.desc}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] gradient-brand p-10 text-white shadow-elevated sm:p-16">
        <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="relative grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-black sm:text-4xl">Get 10% off your first order</h2>
            <p className="mt-3 max-w-md text-white/80">
              Join the NovaMart inner circle for early access to drops, member pricing and seasonal lookbooks.
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!email) return;
              setSent(true);
              setEmail("");
              setTimeout(() => setSent(false), 3000);
            }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-14 flex-1 rounded-full border-0 bg-white/10 px-6 text-base text-white placeholder:text-white/60 backdrop-blur focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button
              type="submit"
              className="h-14 rounded-full bg-white px-7 text-sm font-bold text-[oklch(0.18_0.04_265)] transition hover:scale-[1.02]"
            >
              {sent ? "Subscribed!" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
