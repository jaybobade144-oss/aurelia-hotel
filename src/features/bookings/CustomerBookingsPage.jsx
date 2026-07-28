import { useState, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, X, FileText, BedDouble } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { EmptyState } from "@/components/shared/ui";
import { storage } from "@/services/storage";
import { formatCurrency, formatDate } from "@/lib/utils";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CustomerBookingsPage() {
  const [bookings, setBookings] = useState(() => storage.bookings.getAll());
  const [cancelId, setCancelId] = useState(null);
  const [invoiceBooking, setInvoiceBooking] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");

  const refresh = () => setBookings(storage.bookings.getAll());

  const handleCancel = useCallback(() => {
    storage.bookings.update(cancelId, { status: "cancelled" });
    toast.success("Booking cancelled successfully");
    setCancelId(null);
    refresh();
  }, [cancelId]);

  const filtered = useMemo(() => {
    if (statusFilter === "all") return bookings;
    return bookings.filter((b) => b.status === statusFilter);
  }, [bookings, statusFilter]);

  const active = filtered.filter((b) => ["confirmed", "checked-in", "pending"].includes(b.status));
  const past = filtered.filter((b) => ["checked-out", "cancelled"].includes(b.status));

  const settings = storage.settings.get();
  const taxRate = settings?.taxRate || 12;

  const BookingCard = ({ booking }) => {
    const canCancel = ["pending", "confirmed"].includes(booking.status);
    return (
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="flex flex-col sm:flex-row">
            <div className="sm:w-32 sm:h-auto h-32 w-full">
              <img
                src={storage.rooms.getById(booking.roomId)?.images?.[0] || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=200&q=60"}
                alt={booking.roomType}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 p-4 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-xs text-muted-foreground">{booking.bookingNumber}</p>
                  <h3 className="font-semibold">Room {booking.roomNumber} — {booking.roomType}</h3>
                </div>
                <StatusBadge status={booking.status} />
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {formatDate(booking.checkIn)} — {formatDate(booking.checkOut)}
                </span>
                <span>{booking.nights} nights · {booking.adults} adult{booking.adults > 1 ? "s" : ""}</span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-primary text-lg">{formatCurrency(booking.totalAmount)}</span>
                  <StatusBadge status={booking.paymentStatus} />
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="gap-1.5 text-xs h-7" onClick={() => setInvoiceBooking(booking)}>
                    <FileText className="h-3.5 w-3.5" />
                    Invoice
                  </Button>
                  {canCancel && (
                    <Button size="sm" variant="outline" className="gap-1.5 text-xs h-7 text-destructive border-destructive/50 hover:bg-destructive/5" onClick={() => setCancelId(booking.id)}>
                      <X className="h-3.5 w-3.5" />
                      Cancel
                    </Button>
                  )}
                </div>
              </div>

              {booking.specialRequests && (
                <p className="text-xs text-muted-foreground italic border-t pt-2">📝 {booking.specialRequests}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Bookings</h1>
          <p className="text-muted-foreground">{bookings.length} total reservations</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40"><SelectValue placeholder="Filter by status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Bookings</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="checked-in">Checked In</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="checked-out">Checked Out</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
          <Button asChild size="sm" className="gap-1.5">
            <Link to="/customer/rooms"><BedDouble className="h-4 w-4" />Book Room</Link>
          </Button>
        </div>
      </div>

      <Tabs defaultValue="active">
        <TabsList>
          <TabsTrigger value="active">Active ({active.length})</TabsTrigger>
          <TabsTrigger value="history">History ({past.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="active" className="mt-4">
          {active.length === 0 ? (
            <EmptyState
              icon={CalendarDays}
              title="No active bookings"
              description="Book a room to get started!"
              action={<Button asChild><Link to="/customer/rooms">Browse Rooms</Link></Button>}
            />
          ) : (
            <div className="space-y-4">
              {active.map((booking) => <BookingCard key={booking.id} booking={booking} />)}
            </div>
          )}
        </TabsContent>
        <TabsContent value="history" className="mt-4">
          {past.length === 0 ? (
            <EmptyState icon={CalendarDays} title="No booking history" description="Your past bookings will appear here." />
          ) : (
            <div className="space-y-4">
              {past.map((booking) => <BookingCard key={booking.id} booking={booking} />)}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Cancel Confirm */}
      <ConfirmDialog
        open={!!cancelId}
        onOpenChange={() => setCancelId(null)}
        title="Cancel Booking"
        description="Are you sure you want to cancel this booking? This action cannot be undone."
        onConfirm={handleCancel}
        confirmText="Cancel Booking"
      />

      {/* Invoice Dialog */}
      <Dialog open={!!invoiceBooking} onOpenChange={() => setInvoiceBooking(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Invoice</DialogTitle></DialogHeader>
          {invoiceBooking && (
            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-base">Lumina Grand Hotel</h3>
                  <p className="text-xs text-muted-foreground">1 Harbor View Drive, San Francisco</p>
                </div>
                <div className="text-right">
                  <p className="font-mono font-bold">{invoiceBooking.bookingNumber}</p>
                  <StatusBadge status={invoiceBooking.paymentStatus} />
                </div>
              </div>
              <div className="border-t border-b py-4 space-y-2">
                <div className="flex justify-between"><span className="text-muted-foreground">Guest</span><span>{invoiceBooking.guestName}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Room</span><span>Room {invoiceBooking.roomNumber} ({invoiceBooking.roomType})</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Check-In</span><span>{formatDate(invoiceBooking.checkIn)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Check-Out</span><span>{formatDate(invoiceBooking.checkOut)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Duration</span><span>{invoiceBooking.nights} nights</span></div>
                <div className="flex justify-between border-t pt-2">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatCurrency(invoiceBooking.totalAmount / (1 + taxRate / 100))}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax ({taxRate}%)</span>
                  <span>{formatCurrency(invoiceBooking.totalAmount - invoiceBooking.totalAmount / (1 + taxRate / 100))}</span>
                </div>
                <div className="flex justify-between font-bold text-base border-t pt-2">
                  <span>Total</span>
                  <span className="text-primary">{formatCurrency(invoiceBooking.totalAmount)}</span>
                </div>
              </div>
              {invoiceBooking.specialRequests && (
                <p className="text-xs text-muted-foreground italic">Special requests: {invoiceBooking.specialRequests}</p>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
