import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Award, Globe, Heart, Leaf, Sparkles, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — NovaMart" },
      { name: "description", content: "NovaMart is a design-led shop curating the best products in electronics, fashion and home." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Sparkles, title: "Curation over clutter", desc: "We pick fewer products, but only ones that pass our taste, quality and durability bar." },
  { icon: Leaf, title: "Sustainable by default", desc: "Recycled packaging, carbon-neutral delivery and brand partners with verified supply chains." },
  { icon: Heart, title: "Customer obsessed", desc: "Real humans, real conversations. Our support team is available 24/7 across every channel." },
  { icon: Globe, title: "Global, made local", desc: "We ship to 60+ countries while working with independent makers in the regions we love." },
];

const achievements = [
  { value: "40k+", label: "Happy customers" },
  { value: "120+", label: "Brands curated" },
  { value: "60+", label: "Countries shipped" },
  { value: "4.9★", label: "Average rating" },
];

function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "About" }]} />

      <section className="mt-10 grid items-center gap-12 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Our story</div>
          <h1 className="mt-3 text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl">
            Goods worth keeping. <span className="gradient-text">Brands worth backing.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
            NovaMart started in 2021 with a simple frustration: online shopping had become noisy. We built a
            store that does the opposite — fewer products, deeper stories, and quality you can feel the
            moment your order arrives.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background">
              Shop the edit
            </Link>
            <Link to="/contact" className="rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-muted">
              Get in touch
            </Link>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative">
          <div className="aspect-[5/6] overflow-hidden rounded-[2.5rem] shadow-card">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80"
              alt="NovaMart curated collection"
              className="size-full object-cover"
            />
          </div>
        </motion.div>
      </section>

      <section className="mt-24">
        <div className="grid items-end gap-8 lg:grid-cols-[2fr_1fr]">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Mission</div>
            <h2 className="mt-2 max-w-2xl text-4xl font-black tracking-tight">
              We believe shopping should feel calm, considered and a little bit magical.
            </h2>
          </div>
          <p className="text-muted-foreground">
            Every brand on NovaMart is independently reviewed. Every product is tested by our editors. Every order is packed with care in
            recycled materials.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="rounded-3xl border border-border p-7 transition hover:border-primary hover:shadow-card"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-brand text-white">
                <v.icon className="h-5 w-5" />
              </div>
              <div className="mt-5 text-lg font-bold">{v.title}</div>
              <div className="mt-1 text-sm text-muted-foreground">{v.desc}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mt-24 rounded-[2.5rem] bg-dark p-10 text-dark-foreground sm:p-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <Award className="h-4 w-4" /> Achievements
            </div>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">Numbers worth celebrating</h2>
          </div>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {achievements.map((a) => (
              <div key={a.label}>
                <div className="text-4xl font-black sm:text-5xl">{a.value}</div>
                <div className="mt-2 text-sm text-dark-foreground/70">{a.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-24">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Team</div>
        <h2 className="mt-2 text-4xl font-black tracking-tight">Built by a small, opinionated team</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          We're product people, designers, photographers and writers — distributed across three cities and one shared studio in Lisbon.
        </p>
        <div className="mt-10 grid gap-2 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-3xl border border-border p-6">
            <Users className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold">28 humans · 12 disciplines · 1 mission</span>
          </div>
          <div className="flex items-center gap-3 rounded-3xl border border-border p-6">
            <Leaf className="h-5 w-5 text-success" />
            <span className="text-sm font-semibold">Carbon-neutral operations since 2023</span>
          </div>
        </div>
      </section>
    </div>
  );
}
