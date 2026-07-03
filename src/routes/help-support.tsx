import { createFileRoute, Link } from "@tanstack/react-router";
import { HelpCircle, MessageCircle, FileText, Search, ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const Route = createFileRoute("/help-support")({
  head: () => ({
    meta: [
      { title: "Help & Support — NovaMart" },
      { name: "description", content: "Get help and support for your NovaMart account." },
    ],
  }),
  component: SupportPage,
});

function SupportPage() {
  const helpTopics = [
    { icon: FileText, title: "FAQ", description: "Frequently asked questions" },
    { icon: MessageCircle, title: "Contact Us", description: "Get in touch with our support team" },
    { icon: HelpCircle, title: "Shipping & Returns", description: "Learn about our shipping and return policies" },
    { icon: Search, title: "Track Order", description: "Find your order and track its status" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/settings" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Settings
      </Link>
      
      <Breadcrumbs items={[{ label: "Settings", to: "/settings" }, { label: "Help & Support" }]} />
      <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">Help & Support</h1>
      
      <div className="mt-10 space-y-4">
        {helpTopics.map((topic, index) => (
          <button
            key={index}
            className="flex w-full items-start gap-4 rounded-3xl border border-border bg-background p-6 text-left transition hover:bg-muted"
          >
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-muted">
              <topic.icon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold">{topic.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{topic.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
