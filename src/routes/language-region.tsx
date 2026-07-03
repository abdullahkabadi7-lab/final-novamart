import { createFileRoute, Link } from "@tanstack/react-router";
import { Globe, DollarSign, Clock, ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { useState } from "react";

export const Route = createFileRoute("/language-region")({
  head: () => ({
    meta: [
      { title: "Language & Region — NovaMart" },
      { name: "description", content: "Set your NovaMart language and region preferences." },
    ],
  }),
  component: LanguagePage,
});

function LanguagePage() {
  const [language, setLanguage] = useState("en");
  const [currency, setCurrency] = useState("USD");
  const [timezone, setTimezone] = useState("UTC");

  const languages = [
    { code: "en", name: "English" },
    { code: "es", name: "Español" },
    { code: "fr", name: "Français" },
    { code: "de", name: "Deutsch" },
    { code: "zh", name: "中文" },
  ];

  const currencies = [
    { code: "USD", name: "US Dollar ($)" },
    { code: "EUR", name: "Euro (€)" },
    { code: "GBP", name: "British Pound (£)" },
    { code: "JPY", name: "Japanese Yen (¥)" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/settings" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Settings
      </Link>
      
      <Breadcrumbs items={[{ label: "Settings", to: "/settings" }, { label: "Language & Region" }]} />
      <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">Language & Region</h1>
      
      <div className="mt-10 space-y-4">
        <div className="rounded-3xl border border-border bg-background p-8 shadow-card">
          <h3 className="flex items-center gap-3 text-lg font-bold">
            <Globe className="h-6 w-6" />
            Language
          </h3>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`flex items-center justify-between rounded-2xl border-2 px-6 py-4 text-left transition ${
                  language === lang.code ? "border-foreground bg-muted" : "border-border hover:bg-muted"
                }`}
              >
                <span className="font-semibold">{lang.name}</span>
                {language === lang.code && <div className="h-3 w-3 rounded-full bg-foreground" />}
              </button>
            ))}
          </div>
        </div>
        
        <div className="rounded-3xl border border-border bg-background p-8 shadow-card">
          <h3 className="flex items-center gap-3 text-lg font-bold">
            <DollarSign className="h-6 w-6" />
            Currency
          </h3>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {currencies.map((curr) => (
              <button
                key={curr.code}
                onClick={() => setCurrency(curr.code)}
                className={`flex items-center justify-between rounded-2xl border-2 px-6 py-4 text-left transition ${
                  currency === curr.code ? "border-foreground bg-muted" : "border-border hover:bg-muted"
                }`}
              >
                <span className="font-semibold">{curr.name}</span>
                {currency === curr.code && <div className="h-3 w-3 rounded-full bg-foreground" />}
              </button>
            ))}
          </div>
        </div>
        
        <div className="rounded-3xl border border-border bg-background p-8 shadow-card">
          <h3 className="flex items-center gap-3 text-lg font-bold">
            <Clock className="h-6 w-6" />
            Timezone
          </h3>
          <div className="mt-6">
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full rounded-2xl border border-border bg-background px-6 py-4 outline-none"
            >
              <option value="UTC">UTC</option>
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
              <option value="Europe/London">London (GMT)</option>
              <option value="Europe/Paris">Paris (CET)</option>
              <option value="Asia/Tokyo">Tokyo (JST)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
