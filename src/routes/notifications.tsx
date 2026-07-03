import { createFileRoute, Link } from "@tanstack/react-router";
import { Bell, Mail, Smartphone, AlertCircle, ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { useState } from "react";

export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications — NovaMart" },
      { name: "description", content: "Manage your NovaMart notification preferences." },
    ],
  }),
  component: NotificationsPage,
});

function NotificationsPage() {
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(false);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [promotions, setPromotions] = useState(true);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/settings" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Settings
      </Link>
      
      <Breadcrumbs items={[{ label: "Settings", to: "/settings" }, { label: "Notifications" }]} />
      <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">Notification Preferences</h1>
      
      <div className="mt-10 space-y-4">
        {[
          {
            icon: Mail,
            title: "Email Updates",
            description: "Get updates about your orders and account via email",
            value: emailUpdates,
            setValue: setEmailUpdates,
          },
          {
            icon: Smartphone,
            title: "Push Notifications",
            description: "Receive push notifications on your device",
            value: pushNotifications,
            setValue: setPushNotifications,
          },
          {
            icon: Bell,
            title: "Order Updates",
            description: "Get notified about order status changes",
            value: orderUpdates,
            setValue: setOrderUpdates,
          },
          {
            icon: AlertCircle,
            title: "Promotions & Offers",
            description: "Receive exclusive deals and promotions",
            value: promotions,
            setValue: setPromotions,
          },
        ].map((item, index) => (
          <div key={index} className="rounded-3xl border border-border bg-background p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-muted">
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
              <button
                onClick={() => item.setValue(!item.value)}
                className={`h-8 w-14 rounded-full transition-colors ${
                  item.value ? "bg-foreground" : "bg-muted"
                }`}
              >
                <div
                  className={`h-6 w-6 rounded-full bg-white transition-transform ${
                    item.value ? "translate-x-7" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
