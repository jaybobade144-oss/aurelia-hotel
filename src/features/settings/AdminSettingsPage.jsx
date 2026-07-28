import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/shared/ui";
import { useStorage } from "@/hooks/useStorage";
import { Settings, Building2, Clock, DollarSign, FileText } from "lucide-react";

export default function AdminSettingsPage() {
  const { data: settingsData, save } = useStorage("settings");
  const [form, setForm] = useState(settingsData || {
    hotelName: "Lumina Grand Hotel",
    address: "",
    phone: "",
    email: "",
    website: "",
    currency: "USD",
    checkInTime: "15:00",
    checkOutTime: "11:00",
    taxRate: 12,
    cancellationPolicy: "",
    breakfastIncluded: false,
    totalRooms: 50,
    starRating: 5,
  });

  const handleSave = () => {
    save(form);
    toast.success("Settings saved successfully");
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <PageHeader
        title="Settings"
        description="Configure your hotel's global settings"
        actions={<Button onClick={handleSave} className="gap-2"><Settings className="h-4 w-4" />Save Settings</Button>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hotel Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Building2 className="h-4 w-4 text-primary" />Hotel Information</CardTitle>
            <CardDescription>Basic hotel details and contact information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Hotel Name</Label>
              <Input className="mt-1" value={form.hotelName} onChange={(e) => setForm((p) => ({ ...p, hotelName: e.target.value }))} />
            </div>
            <div>
              <Label>Address</Label>
              <Textarea className="mt-1" rows={2} value={form.address} onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Phone</Label>
                <Input className="mt-1" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
              </div>
              <div>
                <Label>Email</Label>
                <Input className="mt-1" type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Website</Label>
                <Input className="mt-1" value={form.website} onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))} />
              </div>
              <div>
                <Label>Star Rating</Label>
                <Input className="mt-1" type="number" min="1" max="5" value={form.starRating} onChange={(e) => setForm((p) => ({ ...p, starRating: +e.target.value }))} />
              </div>
            </div>
            <div>
              <Label>Total Rooms</Label>
              <Input className="mt-1" type="number" min="1" value={form.totalRooms} onChange={(e) => setForm((p) => ({ ...p, totalRooms: +e.target.value }))} />
            </div>
          </CardContent>
        </Card>

        {/* Operations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" />Operations</CardTitle>
            <CardDescription>Check-in/out times and policies</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Check-In Time</Label>
                <Input className="mt-1" type="time" value={form.checkInTime} onChange={(e) => setForm((p) => ({ ...p, checkInTime: e.target.value }))} />
              </div>
              <div>
                <Label>Check-Out Time</Label>
                <Input className="mt-1" type="time" value={form.checkOutTime} onChange={(e) => setForm((p) => ({ ...p, checkOutTime: e.target.value }))} />
              </div>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg border">
              <div>
                <p className="text-sm font-medium">Breakfast Included</p>
                <p className="text-xs text-muted-foreground">Include breakfast with all bookings</p>
              </div>
              <Switch
                checked={form.breakfastIncluded}
                onCheckedChange={(v) => setForm((p) => ({ ...p, breakfastIncluded: v }))}
              />
            </div>
            <Separator />
            <div>
              <Label>Cancellation Policy</Label>
              <Textarea className="mt-1" rows={3} value={form.cancellationPolicy} onChange={(e) => setForm((p) => ({ ...p, cancellationPolicy: e.target.value }))} placeholder="Describe your cancellation policy..." />
            </div>
          </CardContent>
        </Card>

        {/* Financial */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><DollarSign className="h-4 w-4 text-primary" />Financial</CardTitle>
            <CardDescription>Currency and tax settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Currency</Label>
                <Input className="mt-1" value={form.currency} onChange={(e) => setForm((p) => ({ ...p, currency: e.target.value }))} placeholder="USD" />
              </div>
              <div>
                <Label>Tax Rate (%)</Label>
                <Input className="mt-1" type="number" min="0" max="100" value={form.taxRate} onChange={(e) => setForm((p) => ({ ...p, taxRate: +e.target.value }))} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><FileText className="h-4 w-4 text-primary" />Data Management</CardTitle>
            <CardDescription>Manage application data</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">All data is stored locally in your browser's localStorage. You can export or clear data below.</p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const data = {
                    rooms: JSON.parse(localStorage.getItem("hms_rooms") || "[]"),
                    bookings: JSON.parse(localStorage.getItem("hms_bookings") || "[]"),
                    guests: JSON.parse(localStorage.getItem("hms_guests") || "[]"),
                  };
                  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = "hotel-data-export.json";
                  a.click();
                  toast.success("Data exported successfully");
                }}
              >
                Export Data
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-destructive border-destructive/50 hover:bg-destructive/5"
                onClick={() => {
                  if (confirm("Clear all application data? This cannot be undone.")) {
                    const keysToKeep = ["hms_auth"];
                    Object.keys(localStorage).forEach((key) => {
                      if (key.startsWith("hms_") && !keysToKeep.includes(key)) localStorage.removeItem(key);
                    });
                    toast.success("All data cleared. Reload to see changes.");
                  }
                }}
              >
                Clear All Data
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg" className="gap-2 px-8">
          <Settings className="h-4 w-4" />
          Save All Settings
        </Button>
      </div>
    </div>
  );
}
