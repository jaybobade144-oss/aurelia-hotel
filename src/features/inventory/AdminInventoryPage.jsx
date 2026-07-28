import { useState, useCallback } from "react";
import { Plus, Pencil, Trash2, Package, AlertTriangle } from "lucide-react";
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
import { formatCurrency, formatDate, generateId } from "@/lib/utils";

const CATEGORIES = ["Linens", "Toiletries", "Cleaning", "F&B", "Electronics", "Furniture", "Other"];
const STATUSES = ["normal", "low", "critical"];

const defaultForm = { name: "", category: "Linens", quantity: 0, unit: "pieces", minStock: 10, status: "normal", unitCost: 0, supplier: "", lastRestocked: "" };

export default function AdminInventoryPage() {
  const { data: allItems, create, update, remove } = useStorage("inventory");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState(defaultForm);

  const tableState = useTableState(allItems, ["name", "category", "supplier", "status"], 10);

  const computeStatus = (quantity, minStock) => {
    if (quantity <= 0) return "critical";
    if (quantity < minStock * 0.5) return "critical";
    if (quantity < minStock) return "low";
    return "normal";
  };

  const handleOpenCreate = () => { setEditingItem(null); setForm(defaultForm); setDialogOpen(true); };
  const handleOpenEdit = (item) => { setEditingItem(item); setForm({ ...item }); setDialogOpen(true); };

  const handleSave = useCallback(() => {
    if (!form.name || !form.category) {
      toast.error("Name and category are required");
      return;
    }
    const status = computeStatus(form.quantity, form.minStock);
    if (editingItem) {
      update(editingItem.id, { ...form, status });
      toast.success(`${form.name} updated`);
    } else {
      create({ ...form, status, id: generateId() });
      toast.success(`${form.name} added to inventory`);
    }
    setDialogOpen(false);
  }, [form, editingItem, create, update]);

  const handleDelete = useCallback(() => {
    remove(deleteId);
    toast.success("Item removed from inventory");
    setDeleteId(null);
  }, [deleteId, remove]);

  const lowStockCount = allItems.filter((i) => i.status === "low" || i.status === "critical").length;

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <PageHeader
        title="Inventory"
        description={`${allItems.length} items — ${lowStockCount} need restocking`}
        actions={<Button onClick={handleOpenCreate} className="gap-2"><Plus className="h-4 w-4" />Add Item</Button>}
      />

      {lowStockCount > 0 && (
        <div className="flex items-center gap-3 rounded-xl bg-yellow-50 border border-yellow-200 px-4 py-3">
          <AlertTriangle className="h-5 w-5 text-yellow-600 shrink-0" />
          <p className="text-sm text-yellow-700 font-medium">
            {lowStockCount} item{lowStockCount > 1 ? "s" : ""} below minimum stock level and need{lowStockCount === 1 ? "s" : ""} restocking.
          </p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 max-w-sm"><SearchBar value={tableState.search} onChange={tableState.setSearch} placeholder="Search inventory..." /></div>
        <Select value={tableState.filters.category || "all"} onValueChange={(v) => tableState.setFilter("category", v)}>
          <SelectTrigger className="w-36"><SelectValue placeholder="Category" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={tableState.filters.status || "all"} onValueChange={(v) => tableState.setFilter("status", v)}>
          <SelectTrigger className="w-36"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          {tableState.data.length === 0 ? (
            <EmptyState icon={Package} title="No inventory items" description="Add items to track your inventory." action={<Button onClick={handleOpenCreate} className="gap-2"><Plus className="h-4 w-4" />Add Item</Button>} />
          ) : (
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th><SortableHeader label="Item Name" sortKey="name" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th>Category</th>
                    <th><SortableHeader label="Quantity" sortKey="quantity" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th>Min Stock</th>
                    <th>Unit Cost</th>
                    <th>Supplier</th>
                    <th>Last Restocked</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tableState.data.map((item) => (
                    <tr key={item.id}>
                      <td className="font-medium">{item.name}</td>
                      <td className="text-sm text-muted-foreground">{item.category}</td>
                      <td>
                        <span className={`font-semibold ${item.status === "critical" ? "text-red-600" : item.status === "low" ? "text-yellow-600" : "text-foreground"}`}>
                          {item.quantity} {item.unit}
                        </span>
                      </td>
                      <td className="text-sm text-muted-foreground">{item.minStock} {item.unit}</td>
                      <td className="text-sm">{formatCurrency(item.unitCost)}</td>
                      <td className="text-sm">{item.supplier || "—"}</td>
                      <td className="text-sm text-muted-foreground">{formatDate(item.lastRestocked)}</td>
                      <td><StatusBadge status={item.status} /></td>
                      <td>
                        <div className="flex items-center justify-end gap-1">
                          <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleOpenEdit(item)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => setDeleteId(item.id)}>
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
          <DialogHeader><DialogTitle>{editingItem ? "Edit Item" : "Add Inventory Item"}</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="col-span-2"><Label>Item Name *</Label><Input className="mt-1" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} /></div>
            <div>
              <Label>Category *</Label>
              <Select value={form.category} onValueChange={(v) => setForm((p) => ({ ...p, category: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>{CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label>Unit</Label><Input className="mt-1" value={form.unit} onChange={(e) => setForm((p) => ({ ...p, unit: e.target.value }))} placeholder="pieces, boxes..." /></div>
            <div><Label>Current Quantity</Label><Input className="mt-1" type="number" min="0" value={form.quantity} onChange={(e) => setForm((p) => ({ ...p, quantity: +e.target.value }))} /></div>
            <div><Label>Min Stock Level</Label><Input className="mt-1" type="number" min="0" value={form.minStock} onChange={(e) => setForm((p) => ({ ...p, minStock: +e.target.value }))} /></div>
            <div><Label>Unit Cost ($)</Label><Input className="mt-1" type="number" min="0" step="0.01" value={form.unitCost} onChange={(e) => setForm((p) => ({ ...p, unitCost: +e.target.value }))} /></div>
            <div><Label>Last Restocked</Label><Input className="mt-1" type="date" value={form.lastRestocked} onChange={(e) => setForm((p) => ({ ...p, lastRestocked: e.target.value }))} /></div>
            <div className="col-span-2"><Label>Supplier</Label><Input className="mt-1" value={form.supplier} onChange={(e) => setForm((p) => ({ ...p, supplier: e.target.value }))} /></div>
          </div>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingItem ? "Save Changes" : "Add Item"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)} title="Remove Item" description="Remove this item from inventory?" onConfirm={handleDelete} confirmText="Remove Item" />
    </div>
  );
}
