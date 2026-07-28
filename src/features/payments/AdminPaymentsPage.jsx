import { useState, useCallback } from "react";
import { Plus, Pencil, Trash2, CreditCard, FileText, Download } from "lucide-react";
import { toast } from "sonner";
import { useStorage } from "@/hooks/useStorage";
import { useTableState } from "@/hooks/useTableState";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { SearchBar } from "@/components/shared/SearchBar";
import { SortableHeader } from "@/components/shared/SortableHeader";
import { Pagination } from "@/components/shared/Pagination";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { PageHeader, EmptyState, StatCard } from "@/components/shared/ui";
import { formatCurrency, formatDate, generateId } from "@/lib/utils";
import { generateInvoiceNumber, downloadInvoicePDF } from "@/lib/invoice";
import { storage } from "@/services/storage";

const PAYMENT_METHODS = ["Credit Card", "Debit Card", "Cash", "Bank Transfer", "Check"];
const PAYMENT_STATUSES = ["paid", "unpaid", "partial", "refunded"];

const defaultForm = { bookingNumber: "", guestName: "", amount: 0, method: "Credit Card", status: "paid", transactionId: "", date: "", notes: "" };

export default function AdminPaymentsPage() {
  const { data: allPayments, create, update, remove } = useStorage("payments");
  const settings = storage.settings.get() || {};

  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editingPayment, setEditingPayment] = useState(null);
  const [form, setForm] = useState(defaultForm);
  const [invoicePayment, setInvoicePayment] = useState(null);

  const tableState = useTableState(allPayments, ["guestName", "bookingNumber", "invoiceNumber", "transactionId", "method"], 10);

  const handleOpenCreate = () => { setEditingPayment(null); setForm(defaultForm); setDialogOpen(true); };
  const handleOpenEdit = (p) => { setEditingPayment(p); setForm({ ...p }); setDialogOpen(true); };

  const handleSave = useCallback(() => {
    if (!form.guestName || !form.amount) {
      toast.error("Guest name and amount are required");
      return;
    }
    if (editingPayment) {
      update(editingPayment.id, form);
      toast.success("Payment updated");
    } else {
      create({ ...form, id: generateId(), transactionId: `TXN-${Date.now().toString().slice(-6)}` });
      toast.success("Payment recorded");
    }
    setDialogOpen(false);
  }, [form, editingPayment, create, update]);

  const handleDelete = useCallback(() => {
    remove(deleteId);
    toast.success("Payment deleted");
    setDeleteId(null);
  }, [deleteId, remove]);

  const totalRevenue = allPayments.filter((p) => p.status === "paid").reduce((sum, p) => sum + p.amount, 0);
  const pendingAmount = allPayments.filter((p) => p.status === "unpaid").reduce((sum, p) => sum + p.amount, 0);
  const partialAmount = allPayments.filter((p) => p.status === "partial").reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <PageHeader
        title="Payments & Transactions"
        description="Track all financial transactions, invoices, and collected revenue"
        actions={<Button onClick={handleOpenCreate} className="gap-2 rounded-xl font-semibold btn-hover-effect"><Plus className="h-4 w-4" />Record Payment</Button>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Revenue Collected" value={formatCurrency(totalRevenue)} icon={CreditCard} color="success" />
        <StatCard title="Pending Outstanding" value={formatCurrency(pendingAmount)} icon={CreditCard} color="warning" />
        <StatCard title="Partial Payments" value={formatCurrency(partialAmount)} icon={CreditCard} color="blue" />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 max-w-sm"><SearchBar value={tableState.search} onChange={tableState.setSearch} placeholder="Search guest, booking # or invoice #..." /></div>
        <Select value={tableState.filters.status || "all"} onValueChange={(v) => tableState.setFilter("status", v)}>
          <SelectTrigger className="w-36 rounded-xl"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {PAYMENT_STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={tableState.filters.method || "all"} onValueChange={(v) => tableState.setFilter("method", v)}>
          <SelectTrigger className="w-40 rounded-xl"><SelectValue placeholder="Method" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Methods</SelectItem>
            {PAYMENT_METHODS.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <Card className="overflow-hidden rounded-2xl border-slate-200/80 shadow-sm">
        <CardContent className="p-0">
          {tableState.data.length === 0 ? (
            <EmptyState icon={CreditCard} title="No payments found" description="Record your first payment transaction." action={<Button onClick={handleOpenCreate} className="gap-2 rounded-xl"><Plus className="h-4 w-4" />Record Payment</Button>} />
          ) : (
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Transaction / Invoice #</th>
                    <th>Booking #</th>
                    <th><SortableHeader label="Guest Name" sortKey="guestName" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th><SortableHeader label="Amount" sortKey="amount" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th>Method</th>
                    <th><SortableHeader label="Date" sortKey="date" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tableState.data.map((payment) => {
                    const invoiceNum = payment.invoiceNumber || generateInvoiceNumber(payment.bookingNumber || "");
                    return (
                      <tr key={payment.id}>
                        <td>
                          <div>
                            <span className="font-mono text-xs text-muted-foreground block">{payment.transactionId}</span>
                            <span className="font-mono text-[10px] text-primary font-bold">{invoiceNum}</span>
                          </div>
                        </td>
                        <td><span className="text-xs font-semibold text-slate-900">{payment.bookingNumber || "—"}</span></td>
                        <td className="font-semibold text-sm text-slate-900">{payment.guestName}</td>
                        <td className="font-bold text-sm text-slate-900">{formatCurrency(payment.amount)}</td>
                        <td className="text-xs text-muted-foreground font-medium">{payment.method}</td>
                        <td className="text-xs">{formatDate(payment.date)}</td>
                        <td><StatusBadge status={payment.status} /></td>
                        <td>
                          <div className="flex items-center justify-end gap-1">
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-primary hover:bg-primary/10" onClick={() => downloadInvoicePDF({ ...payment, invoiceNumber: invoiceNum, totalAmount: payment.amount, roomNumber: "101", roomType: "Suite", checkIn: payment.date, checkOut: payment.date, nights: 1 }, settings)} title="Download Invoice (PDF)">
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setInvoicePayment({ ...payment, invoiceNumber: invoiceNum })} title="View Invoice">
                              <FileText className="h-4 w-4" />
                            </Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleOpenEdit(payment)} title="Edit Payment">
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => setDeleteId(payment.id)} title="Delete Payment">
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
        <DialogContent className="max-w-lg rounded-2xl">
          <DialogHeader><DialogTitle className="font-bold">{editingPayment ? "Edit Payment Record" : "Record New Payment"}</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 gap-4 mt-4 text-xs">
            <div><Label className="text-xs font-semibold">Guest Name *</Label><Input className="mt-1 rounded-xl" value={form.guestName} onChange={(e) => setForm((p) => ({ ...p, guestName: e.target.value }))} /></div>
            <div><Label className="text-xs font-semibold">Booking #</Label><Input className="mt-1 rounded-xl" value={form.bookingNumber} onChange={(e) => setForm((p) => ({ ...p, bookingNumber: e.target.value }))} /></div>
            <div><Label className="text-xs font-semibold">Amount ($) *</Label><Input className="mt-1 rounded-xl" type="number" min="0" value={form.amount} onChange={(e) => setForm((p) => ({ ...p, amount: +e.target.value }))} /></div>
            <div>
              <Label className="text-xs font-semibold">Payment Method</Label>
              <Select value={form.method} onValueChange={(v) => setForm((p) => ({ ...p, method: v }))}>
                <SelectTrigger className="mt-1 rounded-xl"><SelectValue /></SelectTrigger>
                <SelectContent>{PAYMENT_METHODS.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs font-semibold">Status</Label>
              <Select value={form.status} onValueChange={(v) => setForm((p) => ({ ...p, status: v }))}>
                <SelectTrigger className="mt-1 rounded-xl"><SelectValue /></SelectTrigger>
                <SelectContent>{PAYMENT_STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label className="text-xs font-semibold">Payment Date</Label><Input className="mt-1 rounded-xl" type="date" value={form.date} onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))} /></div>
            <div className="col-span-2"><Label className="text-xs font-semibold">Notes</Label><Input className="mt-1 rounded-xl" value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} /></div>
          </div>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="rounded-xl font-semibold">Cancel</Button>
            <Button onClick={handleSave} className="rounded-xl font-semibold btn-hover-effect">{editingPayment ? "Save Changes" : "Record Payment"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Invoice Preview */}
      <Dialog open={!!invoicePayment} onOpenChange={() => setInvoicePayment(null)}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader><DialogTitle className="font-bold">Invoice Details</DialogTitle></DialogHeader>
          {invoicePayment && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Lumina Grand Hotel</h3>
                  <p className="text-muted-foreground">1 Harbor View Drive, San Francisco</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs font-bold text-primary">{invoicePayment.invoiceNumber || generateInvoiceNumber(invoicePayment.bookingNumber || "")}</p>
                  <p className="text-[10px] text-muted-foreground">Txn: {invoicePayment.transactionId}</p>
                </div>
              </div>
              <div className="border-t border-b py-3 space-y-2">
                <div className="flex justify-between"><span className="text-muted-foreground">Guest</span><span className="font-semibold text-slate-900">{invoicePayment.guestName}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Booking</span><span className="font-semibold">{invoicePayment.bookingNumber || "—"}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Payment Date</span><span>{formatDate(invoicePayment.date)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Method</span><span>{invoicePayment.method}</span></div>
                <div className="flex justify-between font-bold text-sm border-t pt-2 mt-2">
                  <span>Total Amount</span>
                  <span className="text-primary">{formatCurrency(invoicePayment.amount)}</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <StatusBadge status={invoicePayment.status} />
                <Button size="sm" variant="outline" className="gap-1.5 rounded-xl font-semibold text-primary border-primary/30" onClick={() => downloadInvoicePDF({ ...invoicePayment, totalAmount: invoicePayment.amount, roomNumber: "101", roomType: "Suite", checkIn: invoicePayment.date, checkOut: invoicePayment.date, nights: 1 }, settings)}>
                  <Download className="h-3.5 w-3.5" />
                  Download PDF Invoice
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)} title="Delete Payment" description="Delete this payment record?" onConfirm={handleDelete} confirmText="Delete Payment" />
    </div>
  );
}
