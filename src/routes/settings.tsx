import { createFileRoute, Link } from "@tanstack/react-router";
import { User, Bell, Lock, Palette, Globe, HelpCircle, LogOut, Home, ArrowRight } from "lucide-react";
import { useShop } from "@/store/shop-store";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — NovaMart" },
      { name: "description", content: "Manage your NovaMart account settings and preferences." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const { user, logout } = useShop();

  const settingsItems = [
    { icon: Home, label: "Overview", to: "/settings-overview" },
    { icon: User, label: "Edit Profile", to: "/edit-profile" },
    { icon: Bell, label: "Notifications", to: "/notifications" },
    { icon: Lock, label: "Password", to: "/change-password" },
    { icon: Palette, label: "Appearance", to: "/appearance" },
    { icon: Globe, label: "Language & Region", to: "/language-region" },
    { icon: HelpCircle, label: "Help & Support", to: "/help-support" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Settings" }]} />
      <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">Settings</h1>
      
      {user ? (
        <div className="mt-10 max-w-2xl">
          <div className="space-y-3">
            {settingsItems.map((item, index) => (
              <Link
                key={index}
                to={item.to}
                className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-background p-6 text-left transition hover:bg-muted"
              >
                <div className="flex items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-muted">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-semibold">{item.label}</div>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
              </Link>
            ))}
          </div>
          
          <div className="mt-8">
            <button
              onClick={logout}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-muted-foreground hover:bg-muted"
            >
              <LogOut className="h-4 w-4" />
              Log Out
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-12 grid place-items-center rounded-[2rem] border border-dashed border-border py-24 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-muted">
            <User className="h-7 w-7 text-muted-foreground" />
          </div>
          <h2 className="mt-5 text-2xl font-bold">Not signed in</h2>
          <p className="mt-2 text-sm text-muted-foreground">Please sign in to view your settings.</p>
        </div>
      )}
    </div>
  );
}
