import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 bg-dark text-dark-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 font-bold">
              <span className="grid h-10 w-10 place-items-center rounded-xl gradient-brand text-white text-sm font-black">
                N
              </span>
              <span className="text-xl">NovaMart</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-dark-foreground/70">
              Premium goods, curated daily. From everyday essentials to design-forward statement
              pieces — delivered to your door.
            </p>
            <div className="mt-6 flex gap-2">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 transition hover:border-white/40 hover:bg-white/5"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {[
            {
              title: "Shop",
              links: [
                { label: "All Products", to: "/shop" },
                { label: "New Arrivals", to: "/shop" },
                { label: "Sale", to: "/shop" },
                { label: "Wishlist", to: "/wishlist" },
              ],
            },
            {
              title: "Company",
              links: [
                { label: "About", to: "/about" },
                { label: "Contact", to: "/contact" },
                { label: "Careers", to: "/about" },
                { label: "Press", to: "/about" },
              ],
            },
            {
              title: "Help",
              links: [
                { label: "Shipping", to: "/contact" },
                { label: "Returns", to: "/contact" },
                { label: "FAQ", to: "/contact" },
                { label: "Track Order", to: "/contact" },
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider">{col.title}</h4>
              <ul className="mt-4 space-y-2.5 text-sm text-dark-foreground/70">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="transition hover:text-dark-foreground">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-dark-foreground/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} NovaMart. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-dark-foreground">Privacy</a>
            <a href="#" className="hover:text-dark-foreground">Terms</a>
            <a href="#" className="hover:text-dark-foreground">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
