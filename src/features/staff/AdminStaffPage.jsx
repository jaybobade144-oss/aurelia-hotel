import { useState, useCallback } from "react";
import { Plus, Pencil, Trash2, UserCog } from "lucide-react";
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
import { PageHeader, EmptyState } from "@/components/shared/ui";
import { formatCurrency, generateId } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const ROLES = ["Manager", "Receptionist", "Housekeeper", "Chef", "Security", "Concierge", "Maintenance", "Bellhop"];
const DEPARTMENTS = ["Management", "Front Desk", "Housekeeping", "Food & Beverage", "Security", "Maintenance"];
const SHIFTS = ["Morning", "Day", "Evening", "Night"];
const STATUSES = ["active", "inactive", "on-leave"];

const defaultForm = { firstName: "", lastName: "", email: "", phone: "", role: "Receptionist", department: "Front Desk", status: "active", salary: 3000, hireDate: "", shift: "Day" };

export default function AdminStaffPage() {
  const { data: allStaff, create, update, remove } = useStorage("staff");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editingStaff, setEditingStaff] = useState(null);
  const [form, setForm] = useState(defaultForm);

  const tableState = useTableState(allStaff, ["firstName", "lastName", "email", "role", "department"], 10);

  const handleOpenCreate = () => { setEditingStaff(null); setForm(defaultForm); setDialogOpen(true); };
  const handleOpenEdit = (member) => { setEditingStaff(member); setForm({ ...member }); setDialogOpen(true); };

  const handleSave = useCallback(() => {
    if (!form.firstName || !form.lastName || !form.email) {
      toast.error("First name, last name, and email are required");
      return;
    }
    if (editingStaff) {
      update(editingStaff.id, form);
      toast.success(`Staff member ${form.firstName} ${form.lastName} updated`);
    } else {
      create({ ...form, id: generateId() });
      toast.success(`Staff member ${form.firstName} ${form.lastName} added`);
    }
    setDialogOpen(false);
  }, [form, editingStaff, create, update]);

  const handleDelete = useCallback(() => {
    remove(deleteId);
    toast.success("Staff member removed");
    setDeleteId(null);
  }, [deleteId, remove]);

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <PageHeader
        title="Staff"
        description={`${allStaff.length} team members`}
        actions={<Button onClick={handleOpenCreate} className="gap-2"><Plus className="h-4 w-4" />Add Staff</Button>}
      />

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 max-w-sm"><SearchBar value={tableState.search} onChange={tableState.setSearch} placeholder="Search staff..." /></div>
        <Select value={tableState.filters.department || "all"} onValueChange={(v) => tableState.setFilter("department", v)}>
          <SelectTrigger className="w-44"><SelectValue placeholder="Department" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            {DEPARTMENTS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={tableState.filters.status || "all"} onValueChange={(v) => tableState.setFilter("status", v)}>
          <SelectTrigger className="w-36"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize">{s.replace("-", " ")}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          {tableState.data.length === 0 ? (
            <EmptyState icon={UserCog} title="No staff found" description="Add your first team member." action={<Button onClick={handleOpenCreate} className="gap-2"><Plus className="h-4 w-4" />Add Staff</Button>} />
          ) : (
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Department</th>
                    <th>Shift</th>
                    <th><SortableHeader label="Salary" sortKey="salary" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th>Hire Date</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tableState.data.map((member) => (
                    <tr key={member.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-primary/10 text-primary text-xs">
                              {member.firstName[0]}{member.lastName[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">{member.firstName} {member.lastName}</p>
                            <p className="text-xs text-muted-foreground">{member.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-sm font-medium">{member.role}</td>
                      <td className="text-sm text-muted-foreground">{member.department}</td>
                      <td className="text-sm">{member.shift}</td>
                      <td className="font-medium text-sm">{formatCurrency(member.salary)}/mo</td>
                      <td className="text-sm text-muted-foreground">{member.hireDate || "—"}</td>
                      <td><StatusBadge status={member.status} /></td>
                      <td>
                        <div className="flex items-center justify-end gap-1">
                          <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleOpenEdit(member)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => setDeleteId(member.id)}>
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
          <DialogHeader><DialogTitle>{editingStaff ? "Edit Staff" : "Add Staff Member"}</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div><Label>First Name *</Label><Input className="mt-1" value={form.firstName} onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))} /></div>
            <div><Label>Last Name *</Label><Input className="mt-1" value={form.lastName} onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))} /></div>
            <div><Label>Email *</Label><Input className="mt-1" type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} /></div>
            <div><Label>Phone</Label><Input className="mt-1" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} /></div>
            <div>
              <Label>Role</Label>
              <Select value={form.role} onValueChange={(v) => setForm((p) => ({ ...p, role: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>{ROLES.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label>Department</Label>
              <Select value={form.department} onValueChange={(v) => setForm((p) => ({ ...p, department: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>{DEPARTMENTS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label>Shift</Label>
              <Select value={form.shift} onValueChange={(v) => setForm((p) => ({ ...p, shift: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>{SHIFTS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label>Status</Label>
              <Select value={form.status} onValueChange={(v) => setForm((p) => ({ ...p, status: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>{STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize">{s.replace("-", " ")}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label>Monthly Salary ($)</Label><Input className="mt-1" type="number" min="0" value={form.salary} onChange={(e) => setForm((p) => ({ ...p, salary: +e.target.value }))} /></div>
            <div><Label>Hire Date</Label><Input className="mt-1" type="date" value={form.hireDate} onChange={(e) => setForm((p) => ({ ...p, hireDate: e.target.value }))} /></div>
          </div>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingStaff ? "Save Changes" : "Add Staff"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)} title="Remove Staff Member" description="Are you sure you want to remove this staff member?" onConfirm={handleDelete} confirmText="Remove Staff" />
    </div>
  );
}
