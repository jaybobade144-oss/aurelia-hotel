import { useState, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Heart, Star, BedDouble, Users, Maximize2, CheckCircle, CalendarDays, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { storage } from "@/services/storage";
import { formatCurrency, calculateNights, generateId } from "@/lib/utils";
import { toast } from "sonner";

export default function RoomDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [favs, setFavs] = useState(() => storage.favorites.getAll());
  const [bookingOpen, setBookingOpen] = useState(false);
  const [form, setForm] = useState({
    checkIn: "", checkOut: "", adults: 2, children: 0, specialRequests: "",
  });

  const room = storage.rooms.getById(id);
  if (!room) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">Room not found.</p>
        <Button asChild className="mt-4"><Link to="/customer/rooms">← Back to Rooms</Link></Button>
      </div>
    );
  }

  const isFav = favs.includes(id);
  const nights = form.checkIn && form.checkOut ? calculateNights(form.checkIn, form.checkOut) : 0;
  const totalAmount = nights > 0 ? nights * room.pricePerNight : 0;

  const handleFavorite = () => {
    const newFavs = storage.favorites.toggle(id);
    setFavs(newFavs);
    toast.success(newFavs.includes(id) ? "Added to favorites" : "Removed from favorites");
  };

  const handleBook = useCallback(() => {
    if (!form.checkIn || !form.checkOut) { toast.error("Please select check-in and check-out dates"); return; }
    if (new Date(form.checkIn) >= new Date(form.checkOut)) { toast.error("Check-out must be after check-in"); return; }
    if (nights <= 0) { toast.error("Please select valid dates"); return; }

    const profile = storage.customerProfile.get();
    const booking = {
      id: generateId(),
      bookingNumber: `BK-CUST-${Date.now().toString().slice(-6)}`,
      guestName: profile ? `${profile.firstName} ${profile.lastName}` : "Guest User",
      guestId: "customer",
      roomId: id,
      roomNumber: room.number,
      roomType: room.type,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      nights,
      adults: form.adults,
      children: form.children,
      status: "confirmed",
      paymentStatus: "unpaid",
      totalAmount,
      specialRequests: form.specialRequests,
    };
    storage.bookings.create(booking);
    toast.success(`Booking confirmed! ${room.type} room for ${nights} night${nights > 1 ? "s" : ""}`);
    setBookingOpen(false);
    navigate("/customer/bookings");
  }, [form, nights, totalAmount, room, id, navigate]);

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Back & header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="gap-1.5 text-muted-foreground">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-5">
          {/* Hero Image */}
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src={room.images?.[0] || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80"}
              alt={`Room ${room.number}`}
              className="w-full h-[300px] sm:h-[420px] object-cover"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <StatusBadge status={room.status} />
            </div>
            <button
              onClick={handleFavorite}
              className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${isFav ? "bg-rose-500 text-white" : "bg-white/90 text-muted-foreground hover:text-rose-500"}`}
            >
              <Heart className={`h-5 w-5 ${isFav ? "fill-white" : ""}`} />
            </button>
          </div>

          {/* Room Info */}
          <div>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <h1 className="text-2xl font-bold">Room {room.number} — {room.type}</h1>
                <div className="flex items-center gap-1.5 mt-1 text-yellow-500">
                  <Star className="h-4 w-4 fill-yellow-500" />
                  <span className="font-semibold text-foreground">{room.rating}</span>
                  <span className="text-sm text-muted-foreground">({room.reviews} reviews)</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">{formatCurrency(room.pricePerNight)}</p>
                <p className="text-sm text-muted-foreground">per night</p>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed">{room.description}</p>

            {/* Key details */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5 p-4 rounded-xl bg-muted/40">
              {[
                { icon: BedDouble, label: "Bed Type", value: room.bedType },
                { icon: Users, label: "Capacity", value: `${room.capacity} guests` },
                { icon: Maximize2, label: "Room Size", value: `${room.size} sq ft` },
                { icon: CalendarDays, label: "Floor", value: `Floor ${room.floor}` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="text-center">
                  <Icon className="h-5 w-5 mx-auto mb-1 text-primary" />
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="font-semibold text-sm">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div>
            <h2 className="font-semibold text-lg mb-3">Amenities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {room.amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-2 p-2.5 rounded-lg border bg-card text-sm">
                  <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                  {amenity}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-primary" />
                Book This Room
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Check-In</Label>
                <Input className="mt-1" type="date" min={today} value={form.checkIn} onChange={(e) => setForm((p) => ({ ...p, checkIn: e.target.value }))} />
              </div>
              <div>
                <Label>Check-Out</Label>
                <Input className="mt-1" type="date" min={form.checkIn || today} value={form.checkOut} onChange={(e) => setForm((p) => ({ ...p, checkOut: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Adults</Label>
                  <Input className="mt-1" type="number" min="1" max={room.capacity} value={form.adults} onChange={(e) => setForm((p) => ({ ...p, adults: +e.target.value }))} />
                </div>
                <div>
                  <Label>Children</Label>
                  <Input className="mt-1" type="number" min="0" value={form.children} onChange={(e) => setForm((p) => ({ ...p, children: +e.target.value }))} />
                </div>
              </div>

              {nights > 0 && (
                <div className="rounded-xl bg-muted/50 p-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{formatCurrency(room.pricePerNight)} × {nights} nights</span>
                    <span className="font-medium">{formatCurrency(room.pricePerNight * nights)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-base border-t pt-2">
                    <span>Total</span>
                    <span className="text-primary">{formatCurrency(totalAmount)}</span>
                  </div>
                </div>
              )}

              <Button
                className="w-full gap-2"
                size="lg"
                disabled={room.status !== "available"}
                onClick={() => {
                  if (!form.checkIn || !form.checkOut) { toast.error("Select check-in and check-out dates first"); return; }
                  setBookingOpen(true);
                }}
              >
                {room.status === "available" ? "Confirm Booking" : `Room ${room.status}`}
              </Button>

              {room.status !== "available" && (
                <p className="text-xs text-center text-muted-foreground">This room is currently not available for booking.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Booking Confirmation Dialog */}
      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Confirm Your Booking</DialogTitle></DialogHeader>
          <div className="space-y-3 text-sm">
            <div className="rounded-xl overflow-hidden">
              <img src={room.images?.[0] || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=75"} alt={room.type} className="w-full h-32 object-cover" />
            </div>
            <div className="space-y-2 p-4 rounded-xl bg-muted/40">
              <div className="flex justify-between"><span className="text-muted-foreground">Room</span><span className="font-medium">Room {room.number} — {room.type}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Check-In</span><span>{form.checkIn}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Check-Out</span><span>{form.checkOut}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Duration</span><span>{nights} nights</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Guests</span><span>{form.adults} adult{form.adults > 1 ? "s" : ""}{form.children > 0 ? `, ${form.children} children` : ""}</span></div>
              <div className="flex justify-between font-bold text-base border-t pt-2">
                <span>Total Amount</span>
                <span className="text-primary">{formatCurrency(totalAmount)}</span>
              </div>
            </div>
            <div>
              <Label>Special Requests (optional)</Label>
              <Textarea className="mt-1" rows={2} value={form.specialRequests} onChange={(e) => setForm((p) => ({ ...p, specialRequests: e.target.value }))} placeholder="Any special requests..." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBookingOpen(false)}>Cancel</Button>
            <Button onClick={handleBook} className="gap-2">
              <CheckCircle className="h-4 w-4" />
              Confirm Booking
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
