import { useState, useCallback } from "react";
import { Plus, Pencil, Trash2, Users } from "lucide-react";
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
import { formatCurrency, formatDate, generateId } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const VIP_LEVELS = ["Standard", "Silver", "Gold", "Platinum"];
const ID_TYPES = ["Passport", "National ID", "Driver's License"];

const defaultForm = {
  firstName: "", lastName: "", email: "", phone: "", nationality: "",
  idType: "Passport", idNumber: "", address: "", vipStatus: "Standard",
  totalStays: 0, totalSpent: 0, notes: "",
};

export default function AdminGuestsPage() {
  const { data: allGuests, create, update, remove } = useStorage("guests");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editingGuest, setEditingGuest] = useState(null);
  const [form, setForm] = useState(defaultForm);

  const tableState = useTableState(allGuests, ["firstName", "lastName", "email", "phone", "nationality"], 10);

  const handleOpenCreate = () => { setEditingGuest(null); setForm(defaultForm); setDialogOpen(true); };
  const handleOpenEdit = (guest) => { setEditingGuest(guest); setForm({ ...guest }); setDialogOpen(true); };

  const handleSave = useCallback(() => {
    if (!form.firstName || !form.lastName || !form.email) {
      toast.error("First name, last name and email are required");
      return;
    }
    if (editingGuest) {
      update(editingGuest.id, form);
      toast.success(`Guest ${form.firstName} ${form.lastName} updated`);
    } else {
      create({ ...form, id: generateId() });
      toast.success(`Guest ${form.firstName} ${form.lastName} added`);
    }
    setDialogOpen(false);
  }, [form, editingGuest, create, update]);

  const handleDelete = useCallback(() => {
    remove(deleteId);
    toast.success("Guest removed");
    setDeleteId(null);
  }, [deleteId, remove]);

  const vipColor = (vip) => ({
    Standard: "bg-gray-100 text-gray-700",
    Silver: "bg-slate-100 text-slate-600",
    Gold: "bg-yellow-50 text-yellow-700 border border-yellow-200",
    Platinum: "bg-purple-50 text-purple-700 border border-purple-200",
  }[vip] || "");

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <PageHeader
        title="Guests"
        description={`${allGuests.length} registered guests`}
        actions={<Button onClick={handleOpenCreate} className="gap-2"><Plus className="h-4 w-4" />Add Guest</Button>}
      />

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 max-w-sm">
          <SearchBar value={tableState.search} onChange={tableState.setSearch} placeholder="Search guests..." />
        </div>
        <Select value={tableState.filters.vipStatus || "all"} onValueChange={(v) => tableState.setFilter("vipStatus", v)}>
          <SelectTrigger className="w-36"><SelectValue placeholder="VIP Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All VIP Levels</SelectItem>
            {VIP_LEVELS.map((v) => <SelectItem key={v} value={v}>{v}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          {tableState.data.length === 0 ? (
            <EmptyState icon={Users} title="No guests found" description="Add your first guest or adjust filters." action={<Button onClick={handleOpenCreate} className="gap-2"><Plus className="h-4 w-4" />Add Guest</Button>} />
          ) : (
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Guest</th>
                    <th><SortableHeader label="Email" sortKey="email" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th>Phone</th>
                    <th>Nationality</th>
                    <th><SortableHeader label="Stays" sortKey="totalStays" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th><SortableHeader label="Spent" sortKey="totalSpent" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th>VIP</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tableState.data.map((guest) => (
                    <tr key={guest.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-primary/10 text-primary text-xs">
                              {guest.firstName[0]}{guest.lastName[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">{guest.firstName} {guest.lastName}</p>
                            <p className="text-xs text-muted-foreground">{guest.idType}: {guest.idNumber}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-sm">{guest.email}</td>
                      <td className="text-sm">{guest.phone}</td>
                      <td className="text-sm">{guest.nationality}</td>
                      <td className="text-center font-medium">{guest.totalStays}</td>
                      <td className="font-medium">{formatCurrency(guest.totalSpent)}</td>
                      <td>
                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${vipColor(guest.vipStatus)}`}>
                          {guest.vipStatus}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center justify-end gap-1">
                          <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleOpenEdit(guest)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => setDeleteId(guest.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <Pagination currentPage={tableState.currentPage} totalPages={tableState.totalPages} total={tableState.total} pageSize={tableState.pageSize} onPageChange={tableState.setPage} />
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{editingGuest ? "Edit Guest" : "Add New Guest"}</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div><Label>First Name *</Label><Input className="mt-1" value={form.firstName} onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))} /></div>
            <div><Label>Last Name *</Label><Input className="mt-1" value={form.lastName} onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))} /></div>
            <div><Label>Email *</Label><Input className="mt-1" type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} /></div>
            <div><Label>Phone</Label><Input className="mt-1" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} /></div>
            <div><Label>Nationality</Label><Input className="mt-1" value={form.nationality} onChange={(e) => setForm((p) => ({ ...p, nationality: e.target.value }))} /></div>
            <div>
              <Label>ID Type</Label>
              <Select value={form.idType} onValueChange={(v) => setForm((p) => ({ ...p, idType: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>{ID_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label>ID Number</Label><Input className="mt-1" value={form.idNumber} onChange={(e) => setForm((p) => ({ ...p, idNumber: e.target.value }))} /></div>
            <div>
              <Label>VIP Status</Label>
              <Select value={form.vipStatus} onValueChange={(v) => setForm((p) => ({ ...p, vipStatus: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>{VIP_LEVELS.map((v) => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label>Total Stays</Label><Input className="mt-1" type="number" min="0" value={form.totalStays} onChange={(e) => setForm((p) => ({ ...p, totalStays: +e.target.value }))} /></div>
            <div><Label>Total Spent ($)</Label><Input className="mt-1" type="number" min="0" value={form.totalSpent} onChange={(e) => setForm((p) => ({ ...p, totalSpent: +e.target.value }))} /></div>
            <div className="col-span-2"><Label>Address</Label><Input className="mt-1" value={form.address} onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))} /></div>
            <div className="col-span-2"><Label>Notes</Label><Textarea className="mt-1" rows={2} value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} /></div>
          </div>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingGuest ? "Save Changes" : "Add Guest"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)} title="Remove Guest" description="Are you sure you want to remove this guest?" onConfirm={handleDelete} confirmText="Remove Guest" />
    </div>
  );
}
