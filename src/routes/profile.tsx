import { createFileRoute } from "@tanstack/react-router";
import { User, Mail, Phone, MapPin, Calendar, Edit3 } from "lucide-react";
import { useShop } from "@/store/shop-store";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "My Profile — NovaMart" },
      { name: "description", content: "Manage your NovaMart profile and account details." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user } = useShop();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "My Profile" }]} />
      <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">My Profile</h1>
      
      {user ? (
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div className="rounded-3xl border border-border bg-background p-6 shadow-card">
              <div 
                className="mx-auto grid h-32 w-32 place-items-center rounded-full"
                style={{ backgroundColor: user.avatarColor }}
              >
                <span className="text-4xl font-black uppercase text-white">
                  {user.name.charAt(0)}
                </span>
              </div>
              <h2 className="mt-6 text-center text-2xl font-bold">{user.name}</h2>
              <p className="mt-1 text-center text-sm text-muted-foreground">{user.email}</p>
              <button className="mt-6 w-full rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background">
                <Edit3 className="mx-auto h-4 w-4 inline mr-2" />
                Edit Profile
              </button>
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-border bg-background p-6 shadow-card">
              <h3 className="text-lg font-bold">Account Details</h3>
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-border p-4">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-muted">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Full Name</div>
                    <div className="mt-1 font-semibold">{user.name}</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 rounded-2xl border border-border p-4">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-muted">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Email Address</div>
                    <div className="mt-1 font-semibold">{user.email}</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 rounded-2xl border border-border p-4">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-muted">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Phone Number</div>
                    <div className="mt-1 text-muted-foreground">Add phone number</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 rounded-2xl border border-border p-4">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-muted">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Address</div>
                    <div className="mt-1 text-muted-foreground">Add address</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 rounded-2xl border border-border p-4">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-muted">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Member Since</div>
                    <div className="mt-1 text-muted-foreground">Today</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-12 grid place-items-center rounded-[2rem] border border-dashed border-border py-24 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-muted">
            <User className="h-7 w-7 text-muted-foreground" />
          </div>
          <h2 className="mt-5 text-2xl font-bold">Not signed in</h2>
          <p className="mt-2 text-sm text-muted-foreground">Please sign in to view your profile.</p>
        </div>
      )}
    </div>
  );
}
