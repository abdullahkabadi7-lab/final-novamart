import { createFileRoute, Link } from "@tanstack/react-router";
import { Package, Heart, User, CreditCard, ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const Route = createFileRoute("/settings-overview")({
  head: () => ({
    meta: [
      { title: "Overview — NovaMart" },
      { name: "description", content: "Settings overview for your NovaMart account." },
    ],
  }),
  component: SettingsOverviewPage,
});

function SettingsOverviewPage() {
  const quickLinks = [
    { icon: User, label: "Edit Profile", to: "/edit-profile", description: "Update your personal information" },
    { icon: Package, label: "Orders", to: "/orders", description: "View your order history" },
    { icon: Heart, label: "Wishlist", to: "/wishlist", description: "Manage your saved items" },
    { icon: CreditCard, label: "Password", to: "/change-password", description: "Change your password" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/settings" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Settings
      </Link>
      
      <Breadcrumbs items={[{ label: "Settings", to: "/settings" }, { label: "Overview" }]} />
      <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">Overview</h1>
      
      <div className="mt-10 space-y-8">
        <div className="rounded-3xl border border-border bg-background p-8 shadow-card">
          <h2 className="text-2xl font-bold">Welcome to your settings</h2>
          <p className="mt-2 text-muted-foreground">
            Manage your account, preferences, and orders all in one place.
          </p>
        </div>
        
        <div>
          <h3 className="text-lg font-bold">Quick Links</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {quickLinks.map((link, index) => (
              <Link
                key={index}
                to={link.to}
                className="flex items-start gap-4 rounded-2xl border border-border bg-background p-6 transition hover:bg-muted"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-muted">
                  <link.icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold">{link.label}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{link.description}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
