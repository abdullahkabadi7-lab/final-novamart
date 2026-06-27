import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — NovaMart" },
      { name: "description", content: "Talk to the NovaMart team — we're here 24/7 across email, chat and phone." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Please enter a valid email").max(255),
  subject: z.string().trim().min(2, "Add a subject").max(120),
  message: z.string().trim().min(10, "Tell us a bit more").max(1000),
});

const faqs = [
  { q: "What's your return policy?", a: "Free returns within 30 days of delivery. Items must be unused with original packaging." },
  { q: "How long does shipping take?", a: "Standard 5–7 business days, express 2–3 days, overnight available in most regions." },
  { q: "Do you ship internationally?", a: "Yes — we ship to 60+ countries with calculated duties shown at checkout." },
  { q: "Is my payment secure?", a: "All payments are encrypted with 256-bit SSL. We never store full card details on our servers." },
];

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    toast.success("Message sent! We'll get back within 24 hours.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Contact" }]} />

      <section className="mt-10">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Contact</div>
        <h1 className="mt-3 text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl">
          Let's <span className="gradient-text">talk.</span>
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Have a question, idea or partnership pitch? We typically reply within a few hours, every day.
        </p>
      </section>

      <section className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-[2rem] border border-border bg-background p-8 shadow-card sm:p-10"
        >
          <h2 className="text-xl font-bold">Send us a message</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field
              label="Your name"
              value={form.name}
              error={errors.name}
              onChange={(v) => setForm({ ...form, name: v })}
            />
            <Field
              label="Email"
              type="email"
              value={form.email}
              error={errors.email}
              onChange={(v) => setForm({ ...form, email: v })}
            />
            <Field
              className="sm:col-span-2"
              label="Subject"
              value={form.subject}
              error={errors.subject}
              onChange={(v) => setForm({ ...form, subject: v })}
            />
            <div className="sm:col-span-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Message</span>
                <textarea
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="rounded-2xl border border-border bg-background px-4 py-3 text-sm focus:border-foreground focus:outline-none"
                />
                {errors.message && <span className="text-xs text-sale">{errors.message}</span>}
              </label>
            </div>
          </div>
          <button
            type="submit"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-bold text-background transition hover:bg-foreground/90"
          >
            <Send className="h-4 w-4" /> Send message
          </button>
        </motion.form>

        <div className="flex flex-col gap-4">
          {[
            { icon: Mail, label: "Email", value: "hello@novamart.shop", link: "mailto:hello@novamart.shop" },
            { icon: Phone, label: "Phone", value: "+1 (415) 555-0124", link: "tel:+14155550124" },
            { icon: MessageCircle, label: "Live chat", value: "Available 24/7", link: "#" },
            { icon: MapPin, label: "Studio", value: "Rua das Janelas Verdes 23, Lisbon" },
          ].map((c) => (
            <a
              key={c.label}
              href={c.link ?? "#"}
              className="group flex items-center gap-4 rounded-3xl border border-border p-5 transition hover:border-foreground"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-muted">
                <c.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.label}</div>
                <div className="text-sm font-bold">{c.value}</div>
              </div>
            </a>
          ))}

          <div className="overflow-hidden rounded-3xl border border-border">
            <div className="relative h-56 w-full bg-muted">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,oklch(0.96_0.02_240),oklch(0.92_0.03_265))]" />
              <div className="absolute inset-0 opacity-30" style={{
                backgroundImage:
                  "linear-gradient(rgba(15,23,42,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.18) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }} />
              <div className="absolute inset-0 grid place-items-center">
                <div className="grid h-14 w-14 place-items-center rounded-full gradient-brand text-white shadow-elevated">
                  <MapPin className="h-6 w-6" />
                </div>
              </div>
            </div>
            <div className="p-5 text-sm">
              <div className="font-bold">Lisbon Studio</div>
              <div className="text-muted-foreground">Open Mon–Fri 09:00–18:00 WET</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-24">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">FAQ</div>
        <h2 className="mt-2 text-4xl font-black tracking-tight">Frequently asked</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {faqs.map((f, i) => (
            <motion.details
              key={f.q}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="group rounded-3xl border border-border bg-background p-6 transition hover:border-foreground"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold">
                {f.q}
                <span className="grid h-8 w-8 place-items-center rounded-full bg-muted text-lg transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </motion.details>
          ))}
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  error,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  error?: string;
  className?: string;
}) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 rounded-2xl border border-border bg-background px-4 text-sm focus:border-foreground focus:outline-none"
      />
      {error && <span className="text-xs text-sale">{error}</span>}
    </label>
  );
}
