import { useState, useCallback } from "react";
import { Plus, Pencil, Trash2, CalendarDays, Download, FileText } from "lucide-react";
import { toast } from "sonner";
import { useStorage } from "@/hooks/useStorage";
import { useTableState } from "@/hooks/useTableState";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { SearchBar } from "@/components/shared/SearchBar";
import { SortableHeader } from "@/components/shared/SortableHeader";
import { Pagination } from "@/components/shared/Pagination";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { PageHeader, EmptyState } from "@/components/shared/ui";
import { formatCurrency, formatDate, calculateNights, generateId } from "@/lib/utils";
import { generateInvoiceNumber, downloadInvoicePDF } from "@/lib/invoice";
import { storage } from "@/services/storage";

const BOOKING_STATUSES = ["pending", "confirmed", "checked-in", "checked-out", "cancelled"];
const PAYMENT_STATUSES = ["unpaid", "partial", "paid"];

const defaultForm = {
  guestName: "", roomNumber: "", roomType: "", checkIn: "", checkOut: "",
  adults: 2, children: 0, status: "pending", paymentStatus: "unpaid",
  specialRequests: "", totalAmount: 0,
};

export default function AdminBookingsPage() {
  const { data: allBookings, create, update, remove } = useStorage("bookings");
  const allRooms = storage.rooms.getAll();
  const settings = storage.settings.get() || {};

  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editingBooking, setEditingBooking] = useState(null);
  const [form, setForm] = useState(defaultForm);

  const tableState = useTableState(allBookings, ["guestName", "roomNumber", "bookingNumber", "invoiceNumber", "status"], 10);

  const calcTotal = (checkIn, checkOut, roomNumber) => {
    const room = allRooms.find((r) => r.number === roomNumber);
    if (!room || !checkIn || !checkOut) return 0;
    const nights = calculateNights(checkIn, checkOut);
    return nights > 0 ? nights * room.pricePerNight : 0;
  };

  const handleOpenCreate = () => {
    setEditingBooking(null);
    setForm(defaultForm);
    setDialogOpen(true);
  };

  const handleOpenEdit = (booking) => {
    setEditingBooking(booking);
    setForm({ ...booking });
    setDialogOpen(true);
  };

  const handleSave = useCallback(() => {
    if (!form.guestName || !form.roomNumber || !form.checkIn || !form.checkOut) {
      toast.error("Please fill in all required fields");
      return;
    }
    if (new Date(form.checkIn) >= new Date(form.checkOut)) {
      toast.error("Check-out must be after check-in");
      return;
    }
    const nights = calculateNights(form.checkIn, form.checkOut);
    const room = allRooms.find((r) => r.number === form.roomNumber);
    const totalAmount = form.totalAmount || calcTotal(form.checkIn, form.checkOut, form.roomNumber);
    const bookingNumber = editingBooking ? editingBooking.bookingNumber : `BK-${Date.now().toString().slice(-6)}`;
    const invoiceNumber = editingBooking?.invoiceNumber || generateInvoiceNumber(bookingNumber);

    const data = {
      ...form,
      nights,
      totalAmount,
      roomType: room?.type || form.roomType,
      bookingNumber,
      invoiceNumber,
    };

    if (editingBooking) {
      update(editingBooking.id, data);
      toast.success(`Booking ${data.bookingNumber} updated`);
    } else {
      create({ ...data, id: generateId() });
      toast.success("Booking created successfully");
    }
    setDialogOpen(false);
  }, [form, editingBooking, allRooms, create, update]);

  const handleDelete = useCallback(() => {
    remove(deleteId);
    toast.success("Booking deleted");
    setDeleteId(null);
  }, [deleteId, remove]);

  const handleStatusChange = useCallback((id, newStatus) => {
    update(id, { status: newStatus });
    toast.success(`Booking status updated to ${newStatus}`);
  }, [update]);

  const handlePaymentStatusChange = useCallback((id, newPaymentStatus) => {
    const booking = allBookings.find((b) => b.id === id);
    const invoiceNumber = booking?.invoiceNumber || generateInvoiceNumber(booking?.bookingNumber || "");
    update(id, { paymentStatus: newPaymentStatus, invoiceNumber });
    toast.success(`Payment status updated to ${newPaymentStatus}`);
  }, [allBookings, update]);

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <PageHeader
        title="Bookings & Reservations"
        description={`${allBookings.length} total reservations in management system`}
        actions={
          <Button onClick={handleOpenCreate} className="gap-2 rounded-xl font-semibold btn-hover-effect">
            <Plus className="h-4 w-4" />
            New Booking
          </Button>
        }
      />

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 max-w-sm">
          <SearchBar value={tableState.search} onChange={tableState.setSearch} placeholder="Search guest, room, booking # or invoice #..." />
        </div>
        <Select value={tableState.filters.status || "all"} onValueChange={(v) => tableState.setFilter("status", v)}>
          <SelectTrigger className="w-40 rounded-xl">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {BOOKING_STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize">{s.replace("-", " ")}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={tableState.filters.paymentStatus || "all"} onValueChange={(v) => tableState.setFilter("paymentStatus", v)}>
          <SelectTrigger className="w-36 rounded-xl">
            <SelectValue placeholder="Payment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Payments</SelectItem>
            {PAYMENT_STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <Card className="overflow-hidden rounded-2xl border-slate-200/80 shadow-sm">
        <CardContent className="p-0">
          {tableState.data.length === 0 ? (
            <EmptyState icon={CalendarDays} title="No bookings found" description="No bookings match your search criteria." action={<Button onClick={handleOpenCreate} className="gap-2 rounded-xl"><Plus className="h-4 w-4" />New Booking</Button>} />
          ) : (
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Booking / Invoice #</th>
                    <th><SortableHeader label="Guest Name" sortKey="guestName" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th>Room</th>
                    <th><SortableHeader label="Check-In" sortKey="checkIn" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th>Check-Out</th>
                    <th>Guests</th>
                    <th><SortableHeader label="Total" sortKey="totalAmount" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th>Booking Status</th>
                    <th>Payment Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tableState.data.map((booking) => {
                    const invoiceNum = booking.invoiceNumber || generateInvoiceNumber(booking.bookingNumber);
                    return (
                      <tr key={booking.id}>
                        <td>
                          <div>
                            <span className="font-mono text-xs font-bold text-primary block">{booking.bookingNumber}</span>
                            <span className="font-mono text-[10px] text-muted-foreground">{invoiceNum}</span>
                          </div>
                        </td>
                        <td><div className="font-semibold text-slate-900">{booking.guestName}</div></td>
                        <td>
                          <div className="text-xs">
                            <span className="font-bold text-slate-900">Room {booking.roomNumber}</span>
                            <span className="text-muted-foreground ml-1">({booking.roomType})</span>
                          </div>
                        </td>
                        <td className="text-xs">{formatDate(booking.checkIn)}</td>
                        <td className="text-xs">{formatDate(booking.checkOut)}</td>
                        <td className="text-xs text-center font-medium">{booking.adults || 1}A {booking.children ? `${booking.children}C` : ""}</td>
                        <td className="font-bold text-slate-900">{formatCurrency(booking.totalAmount)}</td>
                        <td>
                          <Select value={booking.status} onValueChange={(v) => handleStatusChange(booking.id, v)}>
                            <SelectTrigger className="h-7 text-xs w-32 border-0 shadow-none p-0">
                              <StatusBadge status={booking.status} />
                            </SelectTrigger>
                            <SelectContent>
                              {BOOKING_STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize text-xs">{s.replace("-", " ")}</SelectItem>)}
                            </SelectContent>
                          </Select>
                        </td>
                        <td>
                          <Select value={booking.paymentStatus} onValueChange={(v) => handlePaymentStatusChange(booking.id, v)}>
                            <SelectTrigger className="h-7 text-xs w-28 border-0 shadow-none p-0">
                              <StatusBadge status={booking.paymentStatus} />
                            </SelectTrigger>
                            <SelectContent>
                              {PAYMENT_STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize text-xs">{s}</SelectItem>)}
                            </SelectContent>
                          </Select>
                        </td>
                        <td>
                          <div className="flex items-center justify-end gap-1">
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-primary hover:bg-primary/10" onClick={() => downloadInvoicePDF(booking, settings)} title="Download PDF Invoice">
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleOpenEdit(booking)} title="Edit Booking">
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => setDeleteId(booking.id)} title="Delete Booking">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          <Pagination currentPage={tableState.currentPage} totalPages={tableState.totalPages} total={tableState.total} pageSize={tableState.pageSize} onPageChange={tableState.setPage} />
        </CardContent>
      </Card>

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-bold">{editingBooking ? "Edit Booking Details" : "New Room Booking"}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 mt-4 text-xs">
            <div>
              <Label className="text-xs font-semibold">Guest Name *</Label>
              <Input className="mt-1 rounded-xl" value={form.guestName} onChange={(e) => setForm((p) => ({ ...p, guestName: e.target.value }))} placeholder="Full guest name" />
            </div>
            <div>
              <Label className="text-xs font-semibold">Room Number *</Label>
              <Select value={form.roomNumber} onValueChange={(v) => {
                const room = allRooms.find((r) => r.number === v);
                setForm((p) => ({ ...p, roomNumber: v, roomType: room?.type || "", totalAmount: calcTotal(p.checkIn, p.checkOut, v) }));
              }}>
                <SelectTrigger className="mt-1 rounded-xl"><SelectValue placeholder="Select room" /></SelectTrigger>
                <SelectContent>
                  {allRooms.map((r) => <SelectItem key={r.id} value={r.number}>Room {r.number} ({r.type}) - {formatCurrency(r.pricePerNight)}/night</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs font-semibold">Check-In Date *</Label>
              <Input className="mt-1 rounded-xl" type="date" value={form.checkIn} onChange={(e) => setForm((p) => ({ ...p, checkIn: e.target.value, totalAmount: calcTotal(e.target.value, p.checkOut, p.roomNumber) }))} />
            </div>
            <div>
              <Label className="text-xs font-semibold">Check-Out Date *</Label>
              <Input className="mt-1 rounded-xl" type="date" value={form.checkOut} onChange={(e) => setForm((p) => ({ ...p, checkOut: e.target.value, totalAmount: calcTotal(p.checkIn, e.target.value, p.roomNumber) }))} />
            </div>
            <div>
              <Label className="text-xs font-semibold">Adults</Label>
              <Input className="mt-1 rounded-xl" type="number" min="1" value={form.adults} onChange={(e) => setForm((p) => ({ ...p, adults: +e.target.value }))} />
            </div>
            <div>
              <Label className="text-xs font-semibold">Children</Label>
              <Input className="mt-1 rounded-xl" type="number" min="0" value={form.children} onChange={(e) => setForm((p) => ({ ...p, children: +e.target.value }))} />
            </div>
            <div>
              <Label className="text-xs font-semibold">Booking Status</Label>
              <Select value={form.status} onValueChange={(v) => setForm((p) => ({ ...p, status: v }))}>
                <SelectTrigger className="mt-1 rounded-xl"><SelectValue /></SelectTrigger>
                <SelectContent>{BOOKING_STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize">{s.replace("-", " ")}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs font-semibold">Payment Status</Label>
              <Select value={form.paymentStatus} onValueChange={(v) => setForm((p) => ({ ...p, paymentStatus: v }))}>
                <SelectTrigger className="mt-1 rounded-xl"><SelectValue /></SelectTrigger>
                <SelectContent>{PAYMENT_STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs font-semibold">Total Amount ($)</Label>
              <Input className="mt-1 rounded-xl" type="number" value={form.totalAmount} onChange={(e) => setForm((p) => ({ ...p, totalAmount: +e.target.value }))} />
            </div>
            <div className="col-span-2">
              <Label className="text-xs font-semibold">Special Requests</Label>
              <Textarea className="mt-1 rounded-xl" rows={2} value={form.specialRequests} onChange={(e) => setForm((p) => ({ ...p, specialRequests: e.target.value }))} placeholder="Any special requests..." />
            </div>
          </div>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="rounded-xl font-semibold">Cancel</Button>
            <Button onClick={handleSave} className="rounded-xl font-semibold btn-hover-effect">{editingBooking ? "Save Changes" : "Create Booking"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Delete Booking"
        description="Are you sure you want to delete this booking?"
        onConfirm={handleDelete}
        confirmText="Delete Booking"
      />
    </div>
  );
}
