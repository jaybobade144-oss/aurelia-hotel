import { useState, useCallback } from "react";
import { Plus, Pencil, Trash2, Sparkles, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { useStorage } from "@/hooks/useStorage";
import { useTableState } from "@/hooks/useTableState";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { formatDate, generateId } from "@/lib/utils";
import { storage } from "@/services/storage";

const TASK_TYPES = ["Regular Clean", "Checkout Clean", "Turndown Service", "Maintenance Check", "Deep Clean", "Linen Change"];
const TASK_STATUSES = ["pending", "in-progress", "completed"];
const PRIORITIES = ["Low", "Medium", "High", "Urgent"];

const defaultForm = { roomId: "", roomNumber: "", type: "Regular Clean", status: "pending", priority: "Medium", assignedTo: "", scheduledDate: "", notes: "" };

export default function AdminHousekeepingPage() {
  const { data: allTasks, create, update, remove } = useStorage("housekeeping");
  const allRooms = storage.rooms.getAll();
  const allStaff = storage.staff.getAll();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [form, setForm] = useState(defaultForm);

  const tableState = useTableState(allTasks, ["roomNumber", "type", "assignedTo", "status", "priority"], 10);

  const handleOpenCreate = () => { setEditingTask(null); setForm(defaultForm); setDialogOpen(true); };
  const handleOpenEdit = (task) => { setEditingTask(task); setForm({ ...task }); setDialogOpen(true); };

  const handleSave = useCallback(() => {
    if (!form.roomNumber || !form.type || !form.scheduledDate) {
      toast.error("Room, task type, and scheduled date are required");
      return;
    }
    if (editingTask) {
      update(editingTask.id, form);
      toast.success("Task updated");
    } else {
      create({ ...form, id: generateId() });
      toast.success("Housekeeping task created");
    }
    setDialogOpen(false);
  }, [form, editingTask, create, update]);

  const handleDelete = useCallback(() => {
    remove(deleteId);
    toast.success("Task deleted");
    setDeleteId(null);
  }, [deleteId, remove]);

  const handleMarkComplete = useCallback((id) => {
    update(id, { status: "completed" });
    toast.success("Task marked as completed");
  }, [update]);

  const priorityColor = (p) => ({ Low: "bg-gray-100 text-gray-600", Medium: "bg-blue-50 text-blue-600", High: "bg-orange-50 text-orange-600", Urgent: "bg-red-50 text-red-600" }[p] || "");

  const pendingCount = allTasks.filter((t) => t.status === "pending").length;
  const inProgressCount = allTasks.filter((t) => t.status === "in-progress").length;
  const completedCount = allTasks.filter((t) => t.status === "completed").length;

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <PageHeader
        title="Housekeeping"
        description="Manage room cleaning and maintenance tasks"
        actions={<Button onClick={handleOpenCreate} className="gap-2"><Plus className="h-4 w-4" />Add Task</Button>}
      />

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Pending", count: pendingCount, color: "text-yellow-600 bg-yellow-50 border border-yellow-100" },
          { label: "In Progress", count: inProgressCount, color: "text-blue-600 bg-blue-50 border border-blue-100" },
          { label: "Completed", count: completedCount, color: "text-emerald-600 bg-emerald-50 border border-emerald-100" },
        ].map(({ label, count, color }) => (
          <div key={label} className={`rounded-xl p-4 ${color}`}>
            <p className="text-2xl font-bold">{count}</p>
            <p className="text-sm font-medium">{label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 max-w-sm"><SearchBar value={tableState.search} onChange={tableState.setSearch} placeholder="Search tasks..." /></div>
        <Select value={tableState.filters.status || "all"} onValueChange={(v) => tableState.setFilter("status", v)}>
          <SelectTrigger className="w-40"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {TASK_STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize">{s.replace("-", " ")}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={tableState.filters.priority || "all"} onValueChange={(v) => tableState.setFilter("priority", v)}>
          <SelectTrigger className="w-36"><SelectValue placeholder="Priority" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priorities</SelectItem>
            {PRIORITIES.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          {tableState.data.length === 0 ? (
            <EmptyState icon={Sparkles} title="No tasks found" description="All clear! Add housekeeping tasks." action={<Button onClick={handleOpenCreate} className="gap-2"><Plus className="h-4 w-4" />Add Task</Button>} />
          ) : (
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Room</th>
                    <th>Task Type</th>
                    <th>Assigned To</th>
                    <th><SortableHeader label="Scheduled" sortKey="scheduledDate" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th>Priority</th>
                    <th><SortableHeader label="Status" sortKey="status" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tableState.data.map((task) => (
                    <tr key={task.id}>
                      <td>
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                          {task.roomNumber}
                        </div>
                      </td>
                      <td className="font-medium text-sm">{task.type}</td>
                      <td className="text-sm">{task.assignedTo || <span className="text-muted-foreground">Unassigned</span>}</td>
                      <td className="text-sm">{formatDate(task.scheduledDate)}</td>
                      <td>
                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${priorityColor(task.priority)}`}>{task.priority}</span>
                      </td>
                      <td><StatusBadge status={task.status} /></td>
                      <td>
                        <div className="flex items-center justify-end gap-1">
                          {task.status !== "completed" && (
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-emerald-600" onClick={() => handleMarkComplete(task.id)} title="Mark complete">
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                          )}
                          <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleOpenEdit(task)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => setDeleteId(task.id)}>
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
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>{editingTask ? "Edit Task" : "New Housekeeping Task"}</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <Label>Room *</Label>
              <Select value={form.roomNumber} onValueChange={(v) => {
                const room = allRooms.find((r) => r.number === v);
                setForm((p) => ({ ...p, roomNumber: v, roomId: room?.id || "" }));
              }}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Select room" /></SelectTrigger>
                <SelectContent>{allRooms.map((r) => <SelectItem key={r.id} value={r.number}>Room {r.number} ({r.type})</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label>Task Type *</Label>
              <Select value={form.type} onValueChange={(v) => setForm((p) => ({ ...p, type: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>{TASK_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label>Status</Label>
              <Select value={form.status} onValueChange={(v) => setForm((p) => ({ ...p, status: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>{TASK_STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize">{s.replace("-", " ")}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label>Priority</Label>
              <Select value={form.priority} onValueChange={(v) => setForm((p) => ({ ...p, priority: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>{PRIORITIES.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label>Assign To</Label>
              <Select value={form.assignedTo} onValueChange={(v) => setForm((p) => ({ ...p, assignedTo: v }))}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Select staff" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Unassigned</SelectItem>
                  {allStaff.map((s) => <SelectItem key={s.id} value={`${s.firstName} ${s.lastName}`}>{s.firstName} {s.lastName} ({s.role})</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Scheduled Date *</Label>
              <Input className="mt-1" type="date" value={form.scheduledDate} onChange={(e) => setForm((p) => ({ ...p, scheduledDate: e.target.value }))} />
            </div>
            <div className="col-span-2"><Label>Notes</Label><Textarea className="mt-1" rows={2} value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} /></div>
          </div>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingTask ? "Save Changes" : "Create Task"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)} title="Delete Task" description="Delete this housekeeping task?" onConfirm={handleDelete} confirmText="Delete Task" />
    </div>
  );
}
