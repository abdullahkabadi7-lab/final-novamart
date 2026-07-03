import { createFileRoute, Link } from "@tanstack/react-router";
import { Sun, Moon, Monitor, ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { useState, useEffect } from "react";

type Theme = "light" | "dark" | "system";

export const Route = createFileRoute("/appearance")({
  head: () => ({
    meta: [
      { title: "Appearance — NovaMart" },
      { name: "description", content: "Customize your NovaMart appearance settings." },
    ],
  }),
  component: AppearancePage,
});

function applyTheme(theme: Theme) {
  const root = window.document.documentElement;
  root.classList.remove("light", "dark");

  if (theme === "system") {
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    root.classList.add(systemTheme);
  } else {
    root.classList.add(theme);
  }

  localStorage.setItem("novamart-theme", theme);
}

function AppearancePage() {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem("novamart-theme");
    return (stored as Theme) || "system";
  });

  useEffect(() => {
    applyTheme(theme);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      if (theme === "system") {
        applyTheme("system");
      }
    };
    mediaQuery.addEventListener("change", handleSystemThemeChange);
    return () => mediaQuery.removeEventListener("change", handleSystemThemeChange);
  }, [theme]);

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
  };

  const themes = [
    { id: "system" as Theme, label: "System", icon: Monitor, description: "Match your system theme" },
    { id: "light" as Theme, label: "Light", icon: Sun, description: "Light mode" },
    { id: "dark" as Theme, label: "Dark", icon: Moon, description: "Dark mode" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/settings" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Settings
      </Link>
      
      <Breadcrumbs items={[{ label: "Settings", to: "/settings" }, { label: "Appearance" }]} />
      <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">Appearance</h1>
      
      <div className="mt-10 max-w-2xl">
        <div className="rounded-3xl border border-border bg-background p-8 shadow-card">
          <h3 className="text-lg font-bold">Theme</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => handleThemeChange(t.id)}
                className={`rounded-2xl border-2 p-6 text-left transition ${
                  theme === t.id ? "border-foreground bg-muted" : "border-border hover:bg-muted"
                }`}
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-muted">
                  <t.icon className="h-6 w-6" />
                </div>
                <h4 className="mt-4 font-semibold">{t.label}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{t.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
