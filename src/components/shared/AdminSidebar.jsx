import { useState } from "react";
import { NavLink, useNavigate, Link } from "react-router-dom";
import {
  LayoutDashboard, BedDouble, CalendarDays, Users, UserCog,
  Sparkles, Package, CreditCard, Settings, LogOut, Hotel,
  Menu, X, ChevronRight, Home,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const adminNavItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Rooms", href: "/admin/rooms", icon: BedDouble },
  { label: "Bookings", href: "/admin/bookings", icon: CalendarDays },
  { label: "Guests", href: "/admin/guests", icon: Users },
  { label: "Staff", href: "/admin/staff", icon: UserCog },
  { label: "Housekeeping", href: "/admin/housekeeping", icon: Sparkles },
  { label: "Inventory", href: "/admin/inventory", icon: Package },
  { label: "Payments", href: "/admin/payments", icon: CreditCard },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs lg:hidden animate-fade-in"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 gradient-sidebar flex flex-col transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 border-r border-sidebar-border shadow-2xl",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo Header */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-sidebar-border">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="rounded-xl bg-primary p-2 text-white shadow-md shadow-primary/30 group-hover:scale-105 transition-transform">
              <Hotel className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-extrabold text-white tracking-tight group-hover:text-primary transition-colors">Lumina Grand</h1>
              <p className="text-[10px] text-white/50 uppercase tracking-widest font-semibold">Admin Portal</p>
            </div>
          </Link>
          <button
            aria-label="Close sidebar"
            className="ml-auto lg:hidden text-white/60 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation items */}
        <nav aria-label="Admin Navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {adminNavItems.map(({ label, href, icon: Icon }) => (
            <NavLink
              key={href}
              to={href}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                cn(
                  "sidebar-item group relative overflow-hidden",
                  isActive ? "sidebar-item-active font-semibold" : "sidebar-item-inactive"
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0 transition-transform group-hover:scale-110" />
              <span className="flex-1">{label}</span>
              <ChevronRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all duration-200 -translate-x-1 group-hover:translate-x-0" />
            </NavLink>
          ))}
        </nav>

        {/* Public home link & Footer */}
        <div className="border-t border-sidebar-border p-4 space-y-3">
          <Link
            to="/"
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-white/60 hover:text-white hover:bg-sidebar-accent transition-colors"
          >
            <Home className="h-4 w-4" />
            View Public Website
          </Link>

          <div className="flex items-center gap-3 pt-2 border-t border-sidebar-border/50">
            <Avatar className="h-9 w-9 border border-white/10">
              <AvatarFallback className="bg-primary/20 text-primary text-xs font-bold">AD</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">Administrator</p>
              <p className="text-[10px] text-white/50 truncate">admin@luminagrand.com</p>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-white/70 hover:text-destructive hover:bg-destructive/20 gap-2 rounded-xl text-xs"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </div>
      </aside>

      {/* Main content wrapper */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between border-b bg-background/95 backdrop-blur px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              aria-label="Open sidebar"
              onClick={() => setMobileOpen(true)}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              <Hotel className="h-4 w-4 text-primary" />
              <span className="font-bold text-sm">Lumina Admin</span>
            </div>
          </div>
          <Button asChild variant="ghost" size="sm" className="text-xs gap-1 text-muted-foreground">
            <Link to="/">Public Site</Link>
          </Button>
        </header>

        <main className="flex-1 overflow-y-auto bg-muted/20">
          {children}
        </main>
      </div>
    </div>
  );
}
