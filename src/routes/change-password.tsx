import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { useState } from "react";

export const Route = createFileRoute("/change-password")({
  head: () => ({
    meta: [
      { title: "Change Password — NovaMart" },
      { name: "description", content: "Update your NovaMart account password." },
    ],
  }),
  component: PasswordPage,
});

function PasswordPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/settings" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Settings
      </Link>
      
      <Breadcrumbs items={[{ label: "Settings", to: "/settings" }, { label: "Change Password" }]} />
      <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">Change Password</h1>
      
      <div className="mt-10 max-w-2xl">
        <div className="rounded-3xl border border-border bg-background p-8 shadow-card">
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold">Current Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4">
                  <Lock className="h-5 w-5 text-muted-foreground" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full rounded-2xl border border-border bg-background py-4 pl-12 pr-12 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-4"
                >
                  {showPassword ? <EyeOff className="h-5 w-5 text-muted-foreground" /> : <Eye className="h-5 w-5 text-muted-foreground" />}
                </button>
              </div>
            </div>
            
            <div>
              <label className="mb-2 block text-sm font-semibold">New Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4">
                  <Lock className="h-5 w-5 text-muted-foreground" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full rounded-2xl border border-border bg-background py-4 pl-12 pr-12 outline-none"
                />
              </div>
            </div>
            
            <div>
              <label className="mb-2 block text-sm font-semibold">Confirm New Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4">
                  <Lock className="h-5 w-5 text-muted-foreground" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-2xl border border-border bg-background py-4 pl-12 pr-12 outline-none"
                />
              </div>
            </div>
          </div>
          
          <div className="mt-8">
            <button className="rounded-full bg-foreground px-8 py-3 text-sm font-semibold text-background">
              Update Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
