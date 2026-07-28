import { useState } from "react";
import { User, Mail, Phone, MapPin, Globe, Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PageHeader } from "@/components/shared/ui";
import { storage } from "@/services/storage";
import { toast } from "sonner";

const PREFERENCES = ["Non-Smoking", "High Floor", "City View", "Pool View", "King Bed", "Twin Beds", "Extra Pillows", "Quiet Room", "Early Check-In", "Late Check-Out"];

export default function CustomerProfilePage() {
  const [form, setForm] = useState(() => storage.customerProfile.get() || {
    firstName: "Alex", lastName: "Guest", email: "alex@email.com",
    phone: "+1 555-0999", address: "", nationality: "", preferences: [],
  });

  const handleSave = () => {
    storage.customerProfile.set(form);
    toast.success("Profile updated successfully");
  };

  const handlePreferenceToggle = (pref) => {
    setForm((prev) => ({
      ...prev,
      preferences: prev.preferences.includes(pref)
        ? prev.preferences.filter((p) => p !== pref)
        : [...prev.preferences, pref],
    }));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="My Profile"
        description="Manage your personal information and preferences"
        actions={
          <Button onClick={handleSave} className="gap-2">
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Avatar Card */}
        <Card>
          <CardContent className="flex flex-col items-center py-8 px-6 text-center">
            <Avatar className="h-20 w-20 mb-4">
              <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
                {form.firstName?.[0]}{form.lastName?.[0]}
              </AvatarFallback>
            </Avatar>
            <h3 className="text-lg font-semibold">{form.firstName} {form.lastName}</h3>
            <p className="text-sm text-muted-foreground">{form.email}</p>
            <div className="mt-4 text-sm text-muted-foreground space-y-1">
              <p>Total stays: <span className="font-medium text-foreground">{storage.bookings.getAll().length}</span></p>
              <p>Favorites: <span className="font-medium text-foreground">{storage.favorites.getAll().length}</span></p>
            </div>
          </CardContent>
        </Card>

        {/* Profile Form */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><User className="h-4 w-4 text-primary" />Personal Information</CardTitle>
            <CardDescription>Update your profile details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>First Name</Label>
                <Input className="mt-1" value={form.firstName} onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))} />
              </div>
              <div>
                <Label>Last Name</Label>
                <Input className="mt-1" value={form.lastName} onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))} />
              </div>
            </div>
            <div>
              <Label className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" />Email Address</Label>
              <Input className="mt-1" type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
            </div>
            <div>
              <Label className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" />Phone Number</Label>
              <Input className="mt-1" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
            </div>
            <div>
              <Label className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />Address</Label>
              <Input className="mt-1" value={form.address} onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))} />
            </div>
            <div>
              <Label className="flex items-center gap-1.5"><Globe className="h-3.5 w-3.5" />Nationality</Label>
              <Input className="mt-1" value={form.nationality} onChange={(e) => setForm((p) => ({ ...p, nationality: e.target.value }))} />
            </div>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Stay Preferences</CardTitle>
            <CardDescription>Tell us how you like your stay</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {PREFERENCES.map((pref) => (
                <button
                  key={pref}
                  onClick={() => handlePreferenceToggle(pref)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-150 ${
                    form.preferences.includes(pref)
                      ? "bg-primary text-white border-primary shadow-sm"
                      : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  {pref}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              {form.preferences.length > 0 ? `${form.preferences.length} preference${form.preferences.length > 1 ? "s" : ""} selected` : "No preferences selected"}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg" className="gap-2 px-8">
          <Save className="h-4 w-4" />
          Save Profile
        </Button>
      </div>
    </div>
  );
}
