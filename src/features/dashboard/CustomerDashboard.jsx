import { useMemo } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, BedDouble, Star, ArrowRight, Sparkles, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { storage } from "@/services/storage";
import { useAuth } from "@/hooks/useAuth";
import { formatCurrency, formatDate } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/StatusBadge";

export default function CustomerDashboard() {
  const { session } = useAuth();
  const profile = storage.customerProfile.get();
  const userEmail = session?.email || profile?.email || "alex.guest@email.com";
  
  // Isolated customer bookings
  const customerBookings = useMemo(() => storage.bookings.getByCustomerEmail(userEmail), [userEmail]);
  const allRooms = storage.rooms.getAll();

  const activeBookings = useMemo(() =>
    customerBookings.filter((b) => b.status === "confirmed" || b.status === "checked-in" || b.status === "pending").slice(0, 3),
    [customerBookings]
  );

  const availableRooms = useMemo(() =>
    allRooms.filter((r) => r.status === "available").slice(0, 3),
    [allRooms]
  );

  const today = new Date();
  const hour = today.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const firstName = profile?.firstName || "Guest";

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Hero */}
      <div className="relative overflow-hidden rounded-3xl gradient-primary p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 opacity-10">
          <Sparkles className="h-48 w-48 -translate-y-8 translate-x-8" />
        </div>
        <div className="relative z-10">
          <p className="text-white/80 text-xs font-semibold uppercase tracking-wider mb-1">{greeting},</p>
          <h1 className="text-3xl font-extrabold mb-2">{firstName} 👋</h1>
          <p className="text-white/90 text-sm max-w-lg mb-6">Welcome to your Lumina Grand guest portal. Manage your suite reservations and enjoy exclusive stays.</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="secondary" className="gap-2 bg-white text-primary hover:bg-white/90 font-semibold rounded-xl btn-hover-effect">
              <Link to="/customer/rooms">
                <BedDouble className="h-4 w-4" />
                Browse Rooms
              </Link>
            </Button>
            <Button asChild variant="outline" className="gap-2 border-white/30 text-white bg-transparent hover:bg-white/10 font-semibold rounded-xl">
              <Link to="/customer/bookings">
                <CalendarDays className="h-4 w-4" />
                My Bookings ({customerBookings.length})
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { label: "Active Reservations", value: activeBookings.length, icon: CalendarDays, color: "text-blue-600 bg-blue-50", link: "/customer/bookings" },
          { label: "Available Luxury Suites", value: allRooms.filter((r) => r.status === "available").length, icon: BedDouble, color: "text-emerald-600 bg-emerald-50", link: "/customer/rooms" },
        ].map(({ label, value, icon: Icon, color, link }) => (
          <Link key={label} to={link}>
            <Card className="card-hover cursor-pointer rounded-2xl border-slate-200/80">
              <CardContent className="flex items-center gap-4 p-6">
                <div className={`rounded-xl p-3.5 ${color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-slate-900">{value}</p>
                  <p className="text-xs text-muted-foreground font-semibold">{label}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground ml-auto" />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer Active Bookings */}
        <Card className="rounded-2xl border-slate-200/80">
          <CardHeader className="flex flex-row items-center justify-between pb-3 border-b">
            <CardTitle className="text-base font-bold">Your Active Reservations</CardTitle>
            <Link to="/customer/bookings" className="text-xs text-primary font-semibold hover:underline">View all →</Link>
          </CardHeader>
          <CardContent className="p-0">
            {activeBookings.length === 0 ? (
              <div className="flex flex-col items-center py-8 text-center px-4">
                <CalendarDays className="h-8 w-8 text-muted-foreground/40 mb-2" />
                <p className="text-sm font-medium text-slate-700">No active bookings yet</p>
                <p className="text-xs text-muted-foreground mt-1">Explore our luxury suites and reserve your stay.</p>
                <Button asChild size="sm" className="mt-4 gap-1.5 rounded-xl font-semibold btn-hover-effect">
                  <Link to="/customer/rooms"><BedDouble className="h-3.5 w-3.5" />Browse Available Rooms</Link>
                </Button>
              </div>
            ) : (
              <div className="divide-y">
                {activeBookings.map((booking) => (
                  <div key={booking.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-muted/20 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                      {booking.roomNumber}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-slate-900">{booking.bookingNumber}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(booking.checkIn)} → {formatDate(booking.checkOut)}</p>
                    </div>
                    <StatusBadge status={booking.status} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Available Rooms Preview */}
        <Card className="rounded-2xl border-slate-200/80">
          <CardHeader className="flex flex-row items-center justify-between pb-3 border-b">
            <CardTitle className="text-base font-bold">Available Now</CardTitle>
            <Link to="/customer/rooms" className="text-xs text-primary font-semibold hover:underline">Explore all →</Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {availableRooms.map((room) => (
                <Link key={room.id} to={`/customer/rooms/${room.id}`}>
                  <div className="flex items-center gap-4 px-5 py-3 hover:bg-muted/30 transition-colors">
                    <img
                      src={room.images?.[0] || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=60&q=60"}
                      alt={`Room ${room.number}`}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-slate-900">Room {room.number} · {room.type}</p>
                      <p className="text-xs text-muted-foreground">{room.bedType} · Up to {room.capacity} guests</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm text-primary">{formatCurrency(room.pricePerNight)}</p>
                      <p className="text-[10px] text-muted-foreground">/night</p>
                    </div>
                    <div className="flex items-center gap-0.5 text-amber-500">
                      <Star className="h-3 w-3 fill-amber-500" />
                      <span className="text-xs font-bold text-slate-900">{room.rating}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
