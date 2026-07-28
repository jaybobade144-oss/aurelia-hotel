import { useMemo } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, BedDouble, Heart, Star, ArrowRight, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { storage } from "@/services/storage";
import { formatCurrency, formatDate } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/StatusBadge";

export default function CustomerDashboard() {
  const allBookings = storage.bookings.getAll();
  const allRooms = storage.rooms.getAll();
  const favorites = storage.favorites.getAll();
  const profile = storage.customerProfile.get();

  const activeBookings = useMemo(() =>
    allBookings.filter((b) => b.status === "confirmed" || b.status === "checked-in").slice(0, 3),
    [allBookings]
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
      <div className="relative overflow-hidden rounded-2xl gradient-primary p-8 text-white">
        <div className="absolute top-0 right-0 opacity-10">
          <Sparkles className="h-48 w-48 -translate-y-8 translate-x-8" />
        </div>
        <div className="relative">
          <p className="text-white/70 text-sm font-medium mb-1">{greeting},</p>
          <h1 className="text-3xl font-bold mb-2">{firstName} 👋</h1>
          <p className="text-white/80 text-base mb-6">Welcome back to Lumina Grand Hotel</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="secondary" className="gap-2 bg-white text-primary hover:bg-white/90">
              <Link to="/customer/rooms">
                <BedDouble className="h-4 w-4" />
                Browse Rooms
              </Link>
            </Button>
            <Button asChild variant="outline" className="gap-2 border-white/30 text-white bg-transparent hover:bg-white/10">
              <Link to="/customer/bookings">
                <CalendarDays className="h-4 w-4" />
                My Bookings
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Active Bookings", value: activeBookings.length, icon: CalendarDays, color: "text-blue-600 bg-blue-50", link: "/customer/bookings" },
          { label: "Available Rooms", value: allRooms.filter((r) => r.status === "available").length, icon: BedDouble, color: "text-emerald-600 bg-emerald-50", link: "/customer/rooms" },
          { label: "Saved Rooms", value: favorites.length, icon: Heart, color: "text-rose-500 bg-rose-50", link: "/customer/favorites" },
        ].map(({ label, value, icon: Icon, color, link }) => (
          <Link key={label} to={link}>
            <Card className="card-hover cursor-pointer">
              <CardContent className="flex items-center gap-4 p-5">
                <div className={`rounded-xl p-3 ${color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{value}</p>
                  <p className="text-sm text-muted-foreground">{label}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground ml-auto" />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Bookings */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Active Bookings</CardTitle>
            <Link to="/customer/bookings" className="text-xs text-primary hover:underline">View all →</Link>
          </CardHeader>
          <CardContent className="p-0">
            {activeBookings.length === 0 ? (
              <div className="flex flex-col items-center py-8 text-center px-4">
                <CalendarDays className="h-8 w-8 text-muted-foreground/40 mb-2" />
                <p className="text-sm text-muted-foreground">No active bookings</p>
                <Button asChild size="sm" className="mt-3 gap-1">
                  <Link to="/customer/rooms"><BedDouble className="h-3.5 w-3.5" />Book a room</Link>
                </Button>
              </div>
            ) : (
              <div className="divide-y">
                {activeBookings.map((booking) => (
                  <div key={booking.id} className="flex items-center gap-4 px-5 py-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                      {booking.roomNumber}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{booking.bookingNumber}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(booking.checkIn)} → {formatDate(booking.checkOut)}</p>
                    </div>
                    <StatusBadge status={booking.status} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Available Rooms */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Available Now</CardTitle>
            <Link to="/customer/rooms" className="text-xs text-primary hover:underline">View all →</Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {availableRooms.map((room) => (
                <Link key={room.id} to={`/customer/rooms/${room.id}`}>
                  <div className="flex items-center gap-4 px-5 py-3 hover:bg-muted/30 transition-colors">
                    <img
                      src={room.images?.[0] || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=60&q=60"}
                      alt={`Room ${room.number}`}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">Room {room.number} · {room.type}</p>
                      <p className="text-xs text-muted-foreground">{room.bedType} · {room.capacity} guests</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm text-primary">{formatCurrency(room.pricePerNight)}</p>
                      <p className="text-xs text-muted-foreground">/night</p>
                    </div>
                    <div className="flex items-center gap-0.5 text-yellow-500">
                      <Star className="h-3 w-3 fill-yellow-500" />
                      <span className="text-xs font-medium text-foreground">{room.rating}</span>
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
