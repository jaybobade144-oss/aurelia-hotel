import { useState, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, X, FileText, BedDouble, CreditCard, Download, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { EmptyState } from "@/components/shared/ui";
import { storage } from "@/services/storage";
import { useAuth } from "@/hooks/useAuth";
import { formatCurrency, formatDate, generateId } from "@/lib/utils";
import { generateInvoiceNumber, downloadInvoicePDF } from "@/lib/invoice";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function CustomerBookingsPage() {
  const { session } = useAuth();
  const profile = storage.customerProfile.get();
  const userEmail = session?.email || profile?.email || "alex.guest@email.com";

  const [bookings, setBookings] = useState(() => storage.bookings.getByCustomerEmail(userEmail));
  const [cancelId, setCancelId] = useState(null);
  const [invoiceBooking, setInvoiceBooking] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [payingId, setPayingId] = useState(null);

  const settings = storage.settings.get() || {};
  const taxRate = settings?.taxRate || 12;

  const refresh = useCallback(() => {
    setBookings(storage.bookings.getByCustomerEmail(userEmail));
  }, [userEmail]);

  const handleCancel = useCallback(() => {
    storage.bookings.update(cancelId, { status: "cancelled" });
    toast.success("Booking cancelled successfully");
    setCancelId(null);
    refresh();
  }, [cancelId, refresh]);

  // Demo Pay Now Action
  const handlePayNow = useCallback((booking) => {
    setPayingId(booking.id);
    const invoiceNum = booking.invoiceNumber || generateInvoiceNumber(booking.bookingNumber);

    setTimeout(() => {
      // Update booking status in central storage
      const updatedBooking = storage.bookings.update(booking.id, {
        paymentStatus: "paid",
        invoiceNumber: invoiceNum,
      });

      // Update/create payment transaction record for Admin
      storage.payments.create({
        id: generateId(),
        bookingId: booking.id,
        bookingNumber: booking.bookingNumber,
        invoiceNumber: invoiceNum,
        guestName: booking.guestName,
        amount: booking.totalAmount,
        method: "Credit Card",
        status: "paid",
        transactionId: `TXN-${invoiceNum.replace("INV-", "")}`,
        date: new Date().toISOString().split("T")[0],
        notes: "Online demo payment completed",
      });

      toast.success(`Payment successful! Invoice ${invoiceNum} generated.`);
      setPayingId(null);
      if (invoiceBooking && invoiceBooking.id === booking.id) {
        setInvoiceBooking(updatedBooking);
      }
      refresh();
    }, 400);
  }, [invoiceBooking, refresh]);

  const filtered = useMemo(() => {
    if (statusFilter === "all") return bookings;
    return bookings.filter((b) => b.status === statusFilter);
  }, [bookings, statusFilter]);

  const active = filtered.filter((b) => ["confirmed", "checked-in", "pending"].includes(b.status));
  const past = filtered.filter((b) => ["checked-out", "cancelled"].includes(b.status));

  const BookingCard = ({ booking }) => {
    const canCancel = ["pending", "confirmed"].includes(booking.status);
    const isUnpaid = booking.paymentStatus !== "paid";
    const invoiceNum = booking.invoiceNumber || generateInvoiceNumber(booking.bookingNumber);

    return (
      <Card className="overflow-hidden rounded-2xl border-slate-200/80 shadow-sm hover:shadow-md transition-all">
        <CardContent className="p-0">
          <div className="flex flex-col sm:flex-row">
            <div className="sm:w-36 sm:h-auto h-36 w-full">
              <img
                src={storage.rooms.getById(booking.roomId)?.images?.[0] || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=200&q=60"}
                alt={booking.roomType}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 p-5 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-mono text-xs text-muted-foreground">{booking.bookingNumber}</p>
                    <span className="font-mono text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-bold">{invoiceNum}</span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 mt-0.5">Room {booking.roomNumber} — {booking.roomType}</h3>
                </div>
                <StatusBadge status={booking.status} />
              </div>

              <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-600">
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4 text-primary" />
                  {formatDate(booking.checkIn)} — {formatDate(booking.checkOut)}
                </span>
                <span>{booking.nights} night{booking.nights > 1 ? "s" : ""} · {booking.adults} adult{booking.adults > 1 ? "s" : ""}</span>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-primary text-lg">{formatCurrency(booking.totalAmount)}</span>
                  <StatusBadge status={booking.paymentStatus} />
                </div>
                <div className="flex flex-wrap gap-2">
                  {/* Pay Now Action for Unpaid Bookings */}
                  {isUnpaid && (
                    <Button
                      size="sm"
                      disabled={payingId === booking.id}
                      onClick={() => handlePayNow(booking)}
                      className="gap-1.5 text-xs h-8 rounded-xl font-semibold btn-hover-effect shadow-sm shadow-emerald-500/20 bg-emerald-600 hover:bg-emerald-700 text-white"
                    >
                      <CreditCard className="h-3.5 w-3.5" />
                      {payingId === booking.id ? "Processing..." : "Pay Now"}
                    </Button>
                  )}

                  {/* Invoice / Download PDF button */}
                  <Button size="sm" variant="outline" className="gap-1.5 text-xs h-8 rounded-xl font-medium" onClick={() => setInvoiceBooking(booking)}>
                    <FileText className="h-3.5 w-3.5" />
                    Invoice
                  </Button>

                  {/* PDF Download Button */}
                  <Button
                    size="sm"
                    variant="outline"
                    className="gap-1.5 text-xs h-8 rounded-xl font-medium text-primary border-primary/30 hover:bg-primary/10"
                    onClick={() => downloadInvoicePDF(booking, settings)}
                  >
                    <Download className="h-3.5 w-3.5" />
                    PDF
                  </Button>

                  {canCancel && (
                    <Button size="sm" variant="outline" className="gap-1.5 text-xs h-8 rounded-xl font-medium text-destructive border-destructive/40 hover:bg-destructive/10" onClick={() => setCancelId(booking.id)}>
                      <X className="h-3.5 w-3.5" />
                      Cancel
                    </Button>
                  )}
                </div>
              </div>

              {booking.specialRequests && (
                <p className="text-xs text-muted-foreground italic bg-slate-50 p-2 rounded-lg">📝 Special Requests: {booking.specialRequests}</p>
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
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">My Reservations</h1>
          <p className="text-xs text-muted-foreground">{bookings.length} reservations found for {userEmail}</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40 rounded-xl"><SelectValue placeholder="Filter by status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="checked-in">Checked In</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="checked-out">Checked Out</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
          <Button asChild size="sm" className="gap-1.5 rounded-xl font-semibold btn-hover-effect">
            <Link to="/customer/rooms"><BedDouble className="h-4 w-4" />Book Room</Link>
          </Button>
        </div>
      </div>

      <Tabs defaultValue="active">
        <TabsList className="rounded-xl">
          <TabsTrigger value="active" className="rounded-lg font-semibold">Active ({active.length})</TabsTrigger>
          <TabsTrigger value="history" className="rounded-lg font-semibold">History ({past.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="active" className="mt-4">
          {active.length === 0 ? (
            <EmptyState
              icon={CalendarDays}
              title="No active reservations"
              description="Explore our available rooms and book your next stay."
              action={<Button asChild className="rounded-xl font-semibold btn-hover-effect"><Link to="/customer/rooms">Browse Available Rooms</Link></Button>}
            />
          ) : (
            <div className="space-y-4">
              {active.map((booking) => <BookingCard key={booking.id} booking={booking} />)}
            </div>
          )}
        </TabsContent>
        <TabsContent value="history" className="mt-4">
          {past.length === 0 ? (
            <EmptyState icon={CalendarDays} title="No booking history" description="Your past completed reservations will appear here." />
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
        title="Cancel Reservation"
        description="Are you sure you want to cancel this room reservation?"
        onConfirm={handleCancel}
        confirmText="Confirm Cancellation"
      />

      {/* Invoice Dialog */}
      <Dialog open={!!invoiceBooking} onOpenChange={() => setInvoiceBooking(null)}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader><DialogTitle className="font-bold">Reservation Invoice</DialogTitle></DialogHeader>
          {invoiceBooking && (
            <div className="space-y-4 text-xs">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Lumina Grand Hotel</h3>
                  <p className="text-muted-foreground">1 Harbor View Drive, San Francisco</p>
                </div>
                <div className="text-right">
                  <p className="font-mono font-bold text-slate-900 text-xs">{invoiceBooking.invoiceNumber || generateInvoiceNumber(invoiceBooking.bookingNumber)}</p>
                  <p className="text-[10px] font-mono text-muted-foreground">Ref: {invoiceBooking.bookingNumber}</p>
                  <div className="mt-1">
                    <StatusBadge status={invoiceBooking.paymentStatus} />
                  </div>
                </div>
              </div>
              <div className="border-t border-b py-3 space-y-2">
                <div className="flex justify-between"><span className="text-muted-foreground">Guest</span><span className="font-semibold">{invoiceBooking.guestName}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Room</span><span className="font-semibold">Room {invoiceBooking.roomNumber} ({invoiceBooking.roomType})</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Check-In</span><span>{formatDate(invoiceBooking.checkIn)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Check-Out</span><span>{formatDate(invoiceBooking.checkOut)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Duration</span><span>{invoiceBooking.nights} night{invoiceBooking.nights > 1 ? "s" : ""}</span></div>
                <div className="flex justify-between border-t pt-2">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatCurrency(invoiceBooking.totalAmount / (1 + taxRate / 100))}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax ({taxRate}%)</span>
                  <span>{formatCurrency(invoiceBooking.totalAmount - invoiceBooking.totalAmount / (1 + taxRate / 100))}</span>
                </div>
                <div className="flex justify-between font-bold text-sm border-t pt-2">
                  <span>Total Amount</span>
                  <span className="text-primary">{formatCurrency(invoiceBooking.totalAmount)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                {invoiceBooking.paymentStatus !== "paid" ? (
                  <Button
                    size="sm"
                    className="w-full gap-2 rounded-xl font-semibold bg-emerald-600 hover:bg-emerald-700 text-white btn-hover-effect"
                    onClick={() => handlePayNow(invoiceBooking)}
                  >
                    <CreditCard className="h-4 w-4" />
                    Pay Now ({formatCurrency(invoiceBooking.totalAmount)})
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full gap-2 rounded-xl font-semibold text-primary border-primary/30 hover:bg-primary/10"
                    onClick={() => downloadInvoicePDF(invoiceBooking, settings)}
                  >
                    <Download className="h-4 w-4" />
                    Download Invoice (PDF)
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
