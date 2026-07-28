import { useState, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import { Heart, Star, BedDouble, Users, Maximize2, Wifi, Filter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { SearchBar } from "@/components/shared/SearchBar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Pagination } from "@/components/shared/Pagination";
import { EmptyState } from "@/components/shared/ui";
import { storage } from "@/services/storage";
import { formatCurrency, paginate } from "@/lib/utils";
import { toast } from "sonner";

const ROOM_TYPES = ["Standard", "Deluxe", "Suite", "Penthouse"];
const AMENITIES = ["WiFi", "Balcony", "Jacuzzi", "Mini Bar", "Butler Service", "Private Pool"];

export default function CustomerRoomsPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [maxPrice, setMaxPrice] = useState("");
  const [amenityFilter, setAmenityFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [favs, setFavs] = useState(() => storage.favorites.getAll());

  const allRooms = storage.rooms.getAll();

  const filtered = useMemo(() => {
    return allRooms.filter((room) => {
      if (search && !`${room.number} ${room.type} ${room.bedType} ${room.description}`.toLowerCase().includes(search.toLowerCase())) return false;
      if (typeFilter !== "all" && room.type !== typeFilter) return false;
      if (maxPrice && room.pricePerNight > +maxPrice) return false;
      if (amenityFilter && !room.amenities.includes(amenityFilter)) return false;
      if (statusFilter !== "all" && room.status !== statusFilter) return false;
      return true;
    });
  }, [allRooms, search, typeFilter, maxPrice, amenityFilter, statusFilter]);

  const paged = useMemo(() => paginate(filtered, page, 6), [filtered, page]);

  const handleFavoriteToggle = useCallback((roomId, e) => {
    e.preventDefault();
    const newFavs = storage.favorites.toggle(roomId);
    setFavs(newFavs);
    const isFav = newFavs.includes(roomId);
    toast.success(isFav ? "Added to favorites" : "Removed from favorites");
  }, []);

  const handleReset = () => {
    setSearch(""); setTypeFilter("all"); setMaxPrice(""); setAmenityFilter(""); setStatusFilter("all"); setPage(1);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Browse Rooms</h1>
        <p className="text-muted-foreground mt-1">{filtered.length} rooms available for your stay</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 p-4 rounded-xl bg-muted/40 border">
        <div className="flex-1 min-w-48">
          <SearchBar value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search rooms..." />
        </div>
        <Select value={typeFilter} onValueChange={(v) => { setTypeFilter(v); setPage(1); }}>
          <SelectTrigger className="w-36 bg-background"><SelectValue placeholder="Room Type" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {ROOM_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
          <SelectTrigger className="w-36 bg-background"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Status</SelectItem>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="occupied">Occupied</SelectItem>
          </SelectContent>
        </Select>
        <Select value={amenityFilter} onValueChange={(v) => { setAmenityFilter(v); setPage(1); }}>
          <SelectTrigger className="w-40 bg-background"><SelectValue placeholder="Amenity" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="">Any Amenity</SelectItem>
            {AMENITIES.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}
          </SelectContent>
        </Select>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">Max $</span>
          <Input
            className="pl-11 w-28 bg-background"
            type="number"
            placeholder="Price"
            value={maxPrice}
            onChange={(e) => { setMaxPrice(e.target.value); setPage(1); }}
          />
        </div>
        <Button variant="ghost" size="sm" onClick={handleReset} className="text-muted-foreground">
          Reset
        </Button>
      </div>

      {/* Room Grid */}
      {paged.data.length === 0 ? (
        <EmptyState icon={BedDouble} title="No rooms match your search" description="Try adjusting your filters or search term." action={<Button onClick={handleReset}>Reset Filters</Button>} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {paged.data.map((room) => {
            const isFav = favs.includes(room.id);
            return (
              <Link key={room.id} to={`/customer/rooms/${room.id}`}>
                <Card className="overflow-hidden card-hover group cursor-pointer h-full flex flex-col">
                  <div className="relative">
                    <img
                      src={room.images?.[0] || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=75"}
                      alt={`Room ${room.number}`}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <StatusBadge status={room.status} />
                    </div>
                    <button
                      onClick={(e) => handleFavoriteToggle(room.id, e)}
                      className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${isFav ? "bg-rose-500 text-white" : "bg-white/90 text-muted-foreground hover:text-rose-500"}`}
                    >
                      <Heart className={`h-4 w-4 ${isFav ? "fill-white" : ""}`} />
                    </button>
                    <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-0.5 rounded-full backdrop-blur-sm">
                      {room.type}
                    </div>
                  </div>
                  <CardContent className="flex-1 flex flex-col p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-base">Room {room.number}</h3>
                        <div className="flex items-center gap-1 text-yellow-500 mt-0.5">
                          <Star className="h-3 w-3 fill-yellow-500" />
                          <span className="text-xs font-medium text-foreground">{room.rating}</span>
                          <span className="text-xs text-muted-foreground">({room.reviews} reviews)</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-primary">{formatCurrency(room.pricePerNight)}</p>
                        <p className="text-xs text-muted-foreground">per night</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" />{room.bedType}</span>
                      <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{room.capacity} guests</span>
                      <span className="flex items-center gap-1"><Maximize2 className="h-3.5 w-3.5" />{room.size} sq ft</span>
                    </div>

                    <div className="flex flex-wrap gap-1 mt-auto">
                      {room.amenities.slice(0, 4).map((a) => (
                        <span key={a} className="text-xs px-2 py-0.5 bg-muted rounded-full text-muted-foreground">{a}</span>
                      ))}
                      {room.amenities.length > 4 && (
                        <span className="text-xs px-2 py-0.5 bg-muted rounded-full text-muted-foreground">+{room.amenities.length - 4} more</span>
                      )}
                    </div>

                    {room.status === "available" && (
                      <div className="mt-3">
                        <div className="w-full py-1.5 px-3 rounded-lg bg-primary/5 border border-primary/20 text-center text-xs text-primary font-medium group-hover:bg-primary group-hover:text-white transition-all duration-200">
                          View & Book →
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {paged.totalPages > 1 && (
        <Pagination
          currentPage={paged.currentPage}
          totalPages={paged.totalPages}
          total={paged.total}
          pageSize={6}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
