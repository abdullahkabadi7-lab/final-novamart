import { createFileRoute, Link } from "@tanstack/react-router";
import { User, Camera, Mail, ArrowLeft } from "lucide-react";
import { useShop } from "@/store/shop-store";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { useState } from "react";

export const Route = createFileRoute("/edit-profile")({
  head: () => ({
    meta: [
      { title: "Edit Profile — NovaMart" },
      { name: "description", content: "Update your NovaMart profile information." },
    ],
  }),
  component: EditProfilePage,
});

function EditProfilePage() {
  const { user } = useShop();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/settings" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Settings
      </Link>
      
      <Breadcrumbs items={[{ label: "Settings", to: "/settings" }, { label: "Edit Profile" }]} />
      <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">Edit Profile</h1>
      
      <div className="mt-10 space-y-6">
        <div className="rounded-3xl border border-border bg-background p-8 shadow-card">
          <h3 className="text-lg font-bold">Profile Photo</h3>
          <div className="mt-6 flex items-center gap-6">
            <div 
              className="grid h-24 w-24 place-items-center rounded-full"
              style={{ backgroundColor: user?.avatarColor }}
            >
              <span className="text-3xl font-black uppercase text-white">
                {user?.name.charAt(0) || "?"}
              </span>
            </div>
            <button className="rounded-full bg-muted px-6 py-3 text-sm font-semibold">
              <Camera className="h-4 w-4 inline mr-2" />
              Change Photo
            </button>
          </div>
        </div>
        
        <div className="rounded-3xl border border-border bg-background p-8 shadow-card">
          <h3 className="text-lg font-bold">Personal Information</h3>
          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold">Full Name</label>
              <div className="flex items-center gap-3 rounded-2xl border border-border bg-background p-4">
                <User className="h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="flex-1 bg-transparent outline-none"
                />
              </div>
            </div>
            
            <div>
              <label className="mb-2 block text-sm font-semibold">Email Address</label>
              <div className="flex items-center gap-3 rounded-2xl border border-border bg-background p-4">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent outline-none"
                />
              </div>
            </div>
          </div>
          
          <div className="mt-8">
            <button className="rounded-full bg-foreground px-8 py-3 text-sm font-semibold text-background">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
