import { useState } from "react";
import { User, Mail, Phone, MapPin, Globe, Save, ShieldCheck, KeyRound, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PageHeader } from "@/components/shared/ui";
import { storage } from "@/services/storage";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

const PREFERENCES = [
  "Non-Smoking", "High Floor", "City View", "Pool View",
  "King Bed", "Twin Beds", "Extra Pillows", "Quiet Room",
  "Early Check-In", "Late Check-Out", "Breakfast Included"
];

export default function CustomerProfilePage() {
  const { session } = useAuth();
  const storedProfile = storage.customerProfile.get();

  // Non-editable identifiers
  const userId = session?.userId || "USR-CUST-8842";
  const userEmail = session?.email || storedProfile?.email || "alex.guest@email.com";
  const userRole = session?.role === "admin" ? "Administrator" : "Guest / Customer";

  // Editable fields
  const [form, setForm] = useState(() => ({
    firstName: storedProfile?.firstName || "Alex",
    lastName: storedProfile?.lastName || "Guest",
    phone: storedProfile?.phone || "+1 (555) 019-2834",
    address: storedProfile?.address || "456 Oak Avenue, San Francisco, CA 94102",
    nationality: storedProfile?.nationality || "American",
    preferences: Array.isArray(storedProfile?.preferences) ? storedProfile.preferences : ["Non-Smoking", "High Floor", "King Bed"],
  }));

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName) {
      toast.error("First Name and Last Name cannot be empty.");
      return;
    }

    const updatedData = {
      ...form,
      email: userEmail, // Email stays unchanged
      userId,
      role: session?.role || "customer",
    };

    storage.customerProfile.set(updatedData);
    toast.success("Profile updated successfully!");
  };

  const handlePreferenceToggle = (pref) => {
    setForm((prev) => {
      const current = Array.isArray(prev.preferences) ? prev.preferences : [];
      return {
        ...prev,
        preferences: current.includes(pref)
          ? current.filter((p) => p !== pref)
          : [...current, pref],
      };
    });
  };

  const myBookingsCount = storage.bookings.getByCustomerEmail(userEmail).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="My Account & Profile"
        description="Manage your personal information, stay preferences, and contact details"
        actions={
          <Button onClick={handleUpdateProfile} className="gap-2 rounded-xl font-semibold btn-hover-effect shadow-md shadow-primary/20">
            <Save className="h-4 w-4" />
            Update Profile
          </Button>
        }
      />

      <form onSubmit={handleUpdateProfile} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User Identity Overview */}
        <Card className="rounded-2xl border-slate-200/80 shadow-sm">
          <CardContent className="flex flex-col items-center py-8 px-6 text-center">
            <Avatar className="h-24 w-24 mb-4 border-2 border-primary/30 shadow-md">
              <AvatarFallback className="bg-primary/10 text-primary text-3xl font-extrabold">
                {form.firstName?.[0]}{form.lastName?.[0]}
              </AvatarFallback>
            </Avatar>
            <h3 className="text-xl font-bold text-slate-900">{form.firstName} {form.lastName}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{userEmail}</p>

            <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
              <ShieldCheck className="h-3.5 w-3.5" />
              {userRole}
            </div>

            <div className="w-full mt-6 pt-5 border-t border-slate-100 text-xs text-slate-600 space-y-2 text-left">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">User ID</span>
                <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">{userId}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Total Reservations</span>
                <span className="font-bold text-slate-900">{myBookingsCount} stay{myBookingsCount !== 1 ? "s" : ""}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Editable Form & Non-Editable Credentials */}
        <Card className="lg:col-span-2 rounded-2xl border-slate-200/80 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-bold">
              <User className="h-4 w-4 text-primary" />
              Personal Information
            </CardTitle>
            <CardDescription className="text-xs">
              System credentials (User ID, Email, Role) are protected and non-editable. You can edit your personal information below.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Non-editable system identifiers */}
            <div className="p-4 rounded-xl bg-slate-100/70 border border-slate-200/60 space-y-3">
              <p className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <KeyRound className="h-3.5 w-3.5 text-slate-500" />
                Protected Account Credentials (Non-Editable)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <Label className="text-[11px] text-muted-foreground">User ID (Read-Only)</Label>
                  <Input disabled value={userId} className="mt-1 bg-white/80 font-mono text-xs cursor-not-allowed opacity-80 rounded-xl" />
                </div>
                <div>
                  <Label className="text-[11px] text-muted-foreground">Email Address (Read-Only)</Label>
                  <Input disabled value={userEmail} className="mt-1 bg-white/80 text-xs cursor-not-allowed opacity-80 rounded-xl" />
                </div>
                <div>
                  <Label className="text-[11px] text-muted-foreground">Account Role (Read-Only)</Label>
                  <Input disabled value={userRole} className="mt-1 bg-white/80 text-xs cursor-not-allowed opacity-80 font-semibold rounded-xl" />
                </div>
              </div>
            </div>

            {/* Editable Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label className="text-xs font-semibold">First Name *</Label>
                <Input
                  className="mt-1 rounded-xl"
                  required
                  value={form.firstName}
                  onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))}
                />
              </div>
              <div>
                <Label className="text-xs font-semibold">Last Name *</Label>
                <Input
                  className="mt-1 rounded-xl"
                  required
                  value={form.lastName}
                  onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <Label className="flex items-center gap-1.5 text-xs font-semibold">
                <Phone className="h-3.5 w-3.5 text-primary" />
                Phone Number
              </Label>
              <Input
                className="mt-1 rounded-xl"
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              />
            </div>

            <div>
              <Label className="flex items-center gap-1.5 text-xs font-semibold">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                Address
              </Label>
              <Input
                className="mt-1 rounded-xl"
                value={form.address}
                onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
              />
            </div>

            <div>
              <Label className="flex items-center gap-1.5 text-xs font-semibold">
                <Globe className="h-3.5 w-3.5 text-primary" />
                Nationality
              </Label>
              <Input
                className="mt-1 rounded-xl"
                value={form.nationality}
                onChange={(e) => setForm((p) => ({ ...p, nationality: e.target.value }))}
              />
            </div>
          </CardContent>
        </Card>

        {/* Stay Preferences */}
        <Card className="lg:col-span-3 rounded-2xl border-slate-200/80 shadow-sm">
          <CardHeader className="pb-3 border-b">
            <CardTitle className="flex items-center gap-2 text-base font-bold">
              <Sparkles className="h-4 w-4 text-amber-500" />
              Stay & Room Preferences
            </CardTitle>
            <CardDescription className="text-xs">
              Select your room preferences for future reservations.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="flex flex-wrap gap-2">
              {PREFERENCES.map((pref) => {
                const selected = (form.preferences || []).includes(pref);
                return (
                  <button
                    type="button"
                    key={pref}
                    onClick={() => handlePreferenceToggle(pref)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 ${
                      selected
                        ? "bg-primary text-white border-primary shadow-sm"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:border-primary/50 hover:text-slate-900"
                    }`}
                  >
                    {pref}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-3 flex justify-end">
          <Button type="submit" size="lg" className="gap-2 px-8 rounded-xl font-semibold btn-hover-effect shadow-lg shadow-primary/25">
            <Save className="h-4 w-4" />
            Update Profile
          </Button>
        </div>
      </form>
    </div>
  );
}
