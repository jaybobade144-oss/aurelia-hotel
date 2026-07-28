import { useState } from "react";
import { NavLink, useNavigate, Link } from "react-router-dom";
import {
  LayoutDashboard, BedDouble, CalendarDays,
  User, LogOut, Hotel, Menu, X, UserPlus, LogIn
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const customerNavItems = [
  { label: "Home", href: "/customer/dashboard", icon: LayoutDashboard },
  { label: "Browse Rooms", href: "/customer/rooms", icon: BedDouble },
  { label: "My Bookings", href: "/customer/bookings", icon: CalendarDays },
  { label: "My Profile", href: "/customer/profile", icon: User },
];

export function CustomerNavbar({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to={isAuthenticated ? "/customer/dashboard" : "/"} className="flex items-center gap-2.5 group">
              <div className="rounded-xl bg-primary p-2 text-white shadow-md shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
                <Hotel className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-lg tracking-tight group-hover:text-primary transition-colors">Lumina Grand</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest block -mt-1">Luxury Stay</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            {isAuthenticated && (
              <nav aria-label="Customer Main Navigation" className="hidden md:flex items-center gap-1.5">
                {customerNavItems.map(({ label, href, icon: Icon }) => (
                  <NavLink
                    key={href}
                    to={href}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 nav-link-indicator",
                        isActive
                          ? "bg-primary/10 text-primary font-semibold shadow-sm"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                      )
                    }
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </NavLink>
                ))}
              </nav>
            )}

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {isAuthenticated ? (
                <div className="hidden md:flex items-center gap-3">
                  <Link to="/customer/profile" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <Avatar className="h-9 w-9 border border-primary/20 shadow-sm">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                        GUEST
                      </AvatarFallback>
                    </Avatar>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="gap-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Button asChild variant="ghost" size="sm" className="rounded-xl font-medium">
                    <Link to="/login" className="flex items-center gap-1.5">
                      <LogIn className="h-4 w-4" />
                      Login
                    </Link>
                  </Button>
                  <Button asChild size="sm" className="rounded-xl font-medium btn-hover-effect shadow-md shadow-primary/25">
                    <Link to="/register" className="flex items-center gap-1.5">
                      <UserPlus className="h-4 w-4" />
                      Register
                    </Link>
                  </Button>
                </div>
              )}

              {/* Mobile Hamburger toggle */}
              <button
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className="md:hidden p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile drawer menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border/80 bg-background/95 backdrop-blur-xl px-4 py-4 space-y-1 animate-fade-in shadow-xl">
            {isAuthenticated ? (
              <>
                {customerNavItems.map(({ label, href, icon: Icon }) => (
                  <NavLink
                    key={href}
                    to={href}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all",
                        isActive ? "bg-primary/10 text-primary font-semibold" : "text-muted-foreground hover:bg-muted"
                      )
                    }
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </NavLink>
                ))}
                <div className="pt-3 border-t mt-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setMobileOpen(false);
                      handleLogout();
                    }}
                    className="gap-2 w-full justify-start text-destructive hover:bg-destructive/10 rounded-xl"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <div className="space-y-2 pt-1">
                <Button asChild variant="outline" className="w-full justify-center gap-2 rounded-xl" onClick={() => setMobileOpen(false)}>
                  <Link to="/login">
                    <LogIn className="h-4 w-4" />
                    Login
                  </Link>
                </Button>
                <Button asChild className="w-full justify-center gap-2 rounded-xl shadow-md shadow-primary/20" onClick={() => setMobileOpen(false)}>
                  <Link to="/register">
                    <UserPlus className="h-4 w-4" />
                    Register Account
                  </Link>
                </Button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Page Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
