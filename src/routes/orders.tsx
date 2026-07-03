import { createFileRoute, Link } from "@tanstack/react-router";
import { Package, ShoppingBag, Truck, CheckCircle2, Clock } from "lucide-react";
import { useShop } from "@/store/shop-store";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const Route = createFileRoute("/orders")({
  head: () => ({
    meta: [
      { title: "Orders — NovaMart" },
      { name: "description", content: "View your order history and track your NovaMart orders." },
    ],
  }),
  component: OrdersPage,
});

function OrdersPage() {
  const { user } = useShop();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Orders" }]} />
      <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">Your Orders</h1>
      
      {user ? (
        <div className="mt-10">
          <div className="grid place-items-center rounded-[2rem] border border-dashed border-border py-24 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-muted">
              <Package className="h-7 w-7 text-muted-foreground" />
            </div>
            <h2 className="mt-5 text-2xl font-bold">No orders yet</h2>
            <p className="mt-2 text-sm text-muted-foreground">You haven't placed any orders yet.</p>
            <Link to="/shop" className="mt-6 inline-flex rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background">
              <ShoppingBag className="h-4 w-4 inline mr-2" />
              Start Shopping
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-12 grid place-items-center rounded-[2rem] border border-dashed border-border py-24 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-muted">
            <Package className="h-7 w-7 text-muted-foreground" />
          </div>
          <h2 className="mt-5 text-2xl font-bold">Not signed in</h2>
          <p className="mt-2 text-sm text-muted-foreground">Please sign in to view your orders.</p>
        </div>
      )}
    </div>
  );
}
