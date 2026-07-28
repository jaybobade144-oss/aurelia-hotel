import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, BedDouble, Star, Users, Maximize2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { EmptyState } from "@/components/shared/ui";
import { storage } from "@/services/storage";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

export default function CustomerFavoritesPage() {
  const [favIds, setFavIds] = useState(() => storage.favorites.getAll());

  const allRooms = storage.rooms.getAll();
  const favoriteRooms = allRooms.filter((r) => favIds.includes(r.id));

  const handleRemove = (roomId) => {
    const newFavs = storage.favorites.toggle(roomId);
    setFavIds(newFavs);
    toast.success("Removed from favorites");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Favorite Rooms</h1>
        <p className="text-muted-foreground mt-1">{favoriteRooms.length} saved rooms</p>
      </div>

      {favoriteRooms.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No favorite rooms yet"
          description="Browse rooms and click the heart icon to save your favorites."
          action={<Button asChild><Link to="/customer/rooms">Browse Rooms</Link></Button>}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {favoriteRooms.map((room) => (
            <Card key={room.id} className="overflow-hidden card-hover">
              <div className="relative">
                <img
                  src={room.images?.[0] || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=75"}
                  alt={`Room ${room.number}`}
                  className="w-full h-44 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <StatusBadge status={room.status} />
                </div>
                <button
                  onClick={() => handleRemove(room.id)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center hover:bg-rose-600 transition-colors"
                >
                  <Heart className="h-4 w-4 fill-white" />
                </button>
              </div>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">Room {room.number} — {room.type}</h3>
                    <div className="flex items-center gap-1 mt-0.5 text-yellow-500">
                      <Star className="h-3 w-3 fill-yellow-500" />
                      <span className="text-xs font-medium text-foreground">{room.rating}</span>
                      <span className="text-xs text-muted-foreground">({room.reviews})</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">{formatCurrency(room.pricePerNight)}</p>
                    <p className="text-xs text-muted-foreground">/night</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" />{room.bedType}</span>
                  <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{room.capacity} guests</span>
                  <span className="flex items-center gap-1"><Maximize2 className="h-3.5 w-3.5" />{room.size} sq ft</span>
                </div>

                <div className="flex gap-2">
                  <Button asChild size="sm" className="flex-1" disabled={room.status !== "available"}>
                    <Link to={`/customer/rooms/${room.id}`}>
                      {room.status === "available" ? "Book Now" : "View Details"}
                    </Link>
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1" asChild>
                    <Link to={`/customer/rooms/${room.id}`}>View Details</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
