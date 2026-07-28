import { useState, useCallback } from "react";
import { Plus, Pencil, Trash2, BedDouble, Eye } from "lucide-react";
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
import { formatCurrency } from "@/lib/utils";

const ROOM_TYPES = ["Standard", "Deluxe", "Suite", "Penthouse"];
const ROOM_STATUSES = ["available", "occupied", "maintenance", "cleaning"];
const BED_TYPES = ["Single", "Twin", "Double", "Queen", "King"];

const AMENITIES_LIST = ["WiFi", "TV", "Air Conditioning", "Mini Bar", "Bathtub", "Work Desk", "Balcony", "Jacuzzi", "Living Room", "Kitchenette", "Butler Service", "Private Pool", "Mini Fridge"];

const defaultForm = {
  number: "", type: "Standard", floor: 1, capacity: 2, pricePerNight: 99,
  status: "available", bedType: "Queen", size: 300,
  amenities: [], description: "", images: [],
};

export default function AdminRoomsPage() {
  const { data: allRooms, create, update, remove } = useStorage("rooms");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editingRoom, setEditingRoom] = useState(null);
  const [form, setForm] = useState(defaultForm);
  const [viewRoom, setViewRoom] = useState(null);

  const tableState = useTableState(
    allRooms,
    ["number", "type", "status", "bedType"],
    10
  );

  const handleOpenCreate = () => {
    setEditingRoom(null);
    setForm(defaultForm);
    setDialogOpen(true);
  };

  const handleOpenEdit = (room) => {
    setEditingRoom(room);
    setForm({ ...room });
    setDialogOpen(true);
  };

  const handleAmenityToggle = (amenity) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleSave = useCallback(() => {
    if (!form.number || !form.type || !form.pricePerNight) {
      toast.error("Please fill in all required fields");
      return;
    }
    if (editingRoom) {
      update(editingRoom.id, form);
      toast.success(`Room ${form.number} updated successfully`);
    } else {
      create(form);
      toast.success(`Room ${form.number} created successfully`);
    }
    setDialogOpen(false);
  }, [form, editingRoom, create, update]);

  const handleDelete = useCallback(() => {
    remove(deleteId);
    toast.success("Room deleted successfully");
    setDeleteId(null);
  }, [deleteId, remove]);

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <PageHeader
        title="Rooms"
        description={`Manage all ${allRooms.length} hotel rooms`}
        actions={
          <Button onClick={handleOpenCreate} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Room
          </Button>
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 max-w-sm">
          <SearchBar value={tableState.search} onChange={tableState.setSearch} placeholder="Search rooms..." />
        </div>
        <Select value={tableState.filters.type || "all"} onValueChange={(v) => tableState.setFilter("type", v)}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Room Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {ROOM_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={tableState.filters.status || "all"} onValueChange={(v) => tableState.setFilter("status", v)}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {ROOM_STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          {tableState.data.length === 0 ? (
            <EmptyState
              icon={BedDouble}
              title="No rooms found"
              description="Try adjusting your search or add a new room."
              action={<Button onClick={handleOpenCreate} className="gap-2"><Plus className="h-4 w-4" />Add Room</Button>}
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th><SortableHeader label="Room" sortKey="number" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th><SortableHeader label="Type" sortKey="type" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th>Floor</th>
                    <th>Bed</th>
                    <th><SortableHeader label="Price/Night" sortKey="pricePerNight" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th>Capacity</th>
                    <th><SortableHeader label="Status" sortKey="status" currentKey={tableState.sortKey} direction={tableState.sortDir} onSort={tableState.handleSort} /></th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tableState.data.map((room) => (
                    <tr key={room.id}>
                      <td>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                            {room.number}
                          </div>
                          <span className="font-medium">Room {room.number}</span>
                        </div>
                      </td>
                      <td>{room.type}</td>
                      <td>Floor {room.floor}</td>
                      <td>{room.bedType}</td>
                      <td className="font-semibold text-primary">{formatCurrency(room.pricePerNight)}</td>
                      <td>{room.capacity} guests</td>
                      <td><StatusBadge status={room.status} /></td>
                      <td>
                        <div className="flex items-center justify-end gap-1">
                          <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setViewRoom(room)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => handleOpenEdit(room)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => setDeleteId(room.id)}>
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
          <Pagination
            currentPage={tableState.currentPage}
            totalPages={tableState.totalPages}
            total={tableState.total}
            pageSize={tableState.pageSize}
            onPageChange={tableState.setPage}
          />
        </CardContent>
      </Card>

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingRoom ? "Edit Room" : "Add New Room"}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <Label>Room Number *</Label>
              <Input className="mt-1" value={form.number} onChange={(e) => setForm((p) => ({ ...p, number: e.target.value }))} placeholder="e.g. 101" />
            </div>
            <div>
              <Label>Room Type *</Label>
              <Select value={form.type} onValueChange={(v) => setForm((p) => ({ ...p, type: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>{ROOM_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label>Floor</Label>
              <Input className="mt-1" type="number" min="1" value={form.floor} onChange={(e) => setForm((p) => ({ ...p, floor: +e.target.value }))} />
            </div>
            <div>
              <Label>Capacity (guests)</Label>
              <Input className="mt-1" type="number" min="1" value={form.capacity} onChange={(e) => setForm((p) => ({ ...p, capacity: +e.target.value }))} />
            </div>
            <div>
              <Label>Price per Night ($) *</Label>
              <Input className="mt-1" type="number" min="1" value={form.pricePerNight} onChange={(e) => setForm((p) => ({ ...p, pricePerNight: +e.target.value }))} />
            </div>
            <div>
              <Label>Bed Type</Label>
              <Select value={form.bedType} onValueChange={(v) => setForm((p) => ({ ...p, bedType: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>{BED_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label>Size (sq ft)</Label>
              <Input className="mt-1" type="number" value={form.size} onChange={(e) => setForm((p) => ({ ...p, size: +e.target.value }))} />
            </div>
            <div>
              <Label>Status</Label>
              <Select value={form.status} onValueChange={(v) => setForm((p) => ({ ...p, status: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>{ROOM_STATUSES.map((s) => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="col-span-2">
              <Label>Description</Label>
              <Textarea className="mt-1" rows={2} value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} placeholder="Room description..." />
            </div>
            <div className="col-span-2">
              <Label>Amenities</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {AMENITIES_LIST.map((amenity) => (
                  <button
                    key={amenity}
                    type="button"
                    onClick={() => handleAmenityToggle(amenity)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                      form.amenities.includes(amenity)
                        ? "bg-primary text-white border-primary"
                        : "border-border text-muted-foreground hover:border-primary/50"
                    }`}
                  >
                    {amenity}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editingRoom ? "Save Changes" : "Create Room"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Room Detail Dialog */}
      <Dialog open={!!viewRoom} onOpenChange={() => setViewRoom(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Room {viewRoom?.number} — {viewRoom?.type}</DialogTitle>
          </DialogHeader>
          {viewRoom && (
            <div className="space-y-4">
              {viewRoom.images?.[0] && (
                <img src={viewRoom.images[0]} alt={`Room ${viewRoom.number}`} className="w-full h-48 object-cover rounded-xl" />
              )}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><p className="text-muted-foreground">Floor</p><p className="font-medium">Floor {viewRoom.floor}</p></div>
                <div><p className="text-muted-foreground">Capacity</p><p className="font-medium">{viewRoom.capacity} guests</p></div>
                <div><p className="text-muted-foreground">Bed Type</p><p className="font-medium">{viewRoom.bedType}</p></div>
                <div><p className="text-muted-foreground">Size</p><p className="font-medium">{viewRoom.size} sq ft</p></div>
                <div><p className="text-muted-foreground">Price/Night</p><p className="font-medium text-primary">{formatCurrency(viewRoom.pricePerNight)}</p></div>
                <div><p className="text-muted-foreground">Status</p><StatusBadge status={viewRoom.status} /></div>
              </div>
              <div>
                <p className="text-muted-foreground text-sm mb-1">Description</p>
                <p className="text-sm">{viewRoom.description || "No description provided."}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm mb-2">Amenities</p>
                <div className="flex flex-wrap gap-1.5">
                  {viewRoom.amenities?.map((a) => (
                    <span key={a} className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">{a}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Delete Room"
        description="Are you sure you want to delete this room? This action cannot be undone."
        onConfirm={handleDelete}
        confirmText="Delete Room"
      />
    </div>
  );
}
