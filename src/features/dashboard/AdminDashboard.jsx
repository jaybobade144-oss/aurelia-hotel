import { useMemo } from "react";
import {
  BedDouble, CalendarDays, Users, DollarSign,
  TrendingUp, CheckCircle, Clock, AlertCircle,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { storage } from "@/services/storage";
import { formatCurrency, formatDate } from "@/lib/utils";
import { StatCard, PageHeader } from "@/components/shared/ui";
import { StatusBadge } from "@/components/shared/StatusBadge";

const CHART_COLORS = ["#8b5cf6", "#10b981", "#f59e0b", "#ef4444", "#3b82f6"];

const monthlyRevenue = [
  { month: "Jan", revenue: 28500, bookings: 42 },
  { month: "Feb", revenue: 32000, bookings: 48 },
  { month: "Mar", revenue: 41200, bookings: 61 },
  { month: "Apr", revenue: 38900, bookings: 57 },
  { month: "May", revenue: 45600, bookings: 68 },
  { month: "Jun", revenue: 52100, bookings: 76 },
  { month: "Jul", revenue: 58400, bookings: 84 },
];

export default function AdminDashboard() {
  const rooms = storage.rooms.getAll();
  const bookings = storage.bookings.getAll();
  const guests = storage.guests.getAll();
  const payments = storage.payments.getAll();

  const stats = useMemo(() => {
    const totalRevenue = payments.filter((p) => p.status === "paid").reduce((sum, p) => sum + p.amount, 0);
    const availableRooms = rooms.filter((r) => r.status === "available").length;
    const occupiedRooms = rooms.filter((r) => r.status === "occupied" || r.status === "cleaning").length;
    const occupancyRate = rooms.length > 0 ? Math.round((occupiedRooms / rooms.length) * 100) : 0;
    const activeBookings = bookings.filter((b) => b.status === "checked-in" || b.status === "confirmed").length;
    const pendingBookings = bookings.filter((b) => b.status === "pending").length;

    return { totalRevenue, availableRooms, occupancyRate, activeBookings, pendingBookings, totalGuests: guests.length };
  }, [rooms, bookings, guests, payments]);

  const roomTypeData = useMemo(() => {
    const types = {};
    rooms.forEach((r) => { types[r.type] = (types[r.type] || 0) + 1; });
    return Object.entries(types).map(([name, value]) => ({ name, value }));
  }, [rooms]);

  const roomStatusData = useMemo(() => {
    const statuses = {};
    rooms.forEach((r) => { statuses[r.status] = (statuses[r.status] || 0) + 1; });
    return Object.entries(statuses).map(([name, value]) => ({ name: name.replace("-", " "), value }));
  }, [rooms]);

  const recentBookings = useMemo(() =>
    [...bookings].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5),
    [bookings]
  );

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <PageHeader
        title="Dashboard"
        description="Welcome back — here's what's happening at Lumina Grand today."
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
          description="From paid bookings"
          icon={DollarSign}
          trend={12.5}
          color="primary"
        />
        <StatCard
          title="Occupancy Rate"
          value={`${stats.occupancyRate}%`}
          description={`${rooms.filter(r => r.status === "available").length} rooms available`}
          icon={BedDouble}
          trend={3.2}
          color="success"
        />
        <StatCard
          title="Active Bookings"
          value={stats.activeBookings}
          description={`${stats.pendingBookings} pending review`}
          icon={CalendarDays}
          trend={8.1}
          color="blue"
        />
        <StatCard
          title="Total Guests"
          value={stats.totalGuests}
          description="Registered in system"
          icon={Users}
          trend={5.7}
          color="warning"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              Revenue Overview
            </CardTitle>
            <CardDescription>Monthly revenue and bookings for 2024</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={monthlyRevenue}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v, n) => n === "revenue" ? formatCurrency(v) : v} />
                <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" fill="url(#colorRevenue)" strokeWidth={2} name="Revenue" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Room Status Pie */}
        <Card>
          <CardHeader>
            <CardTitle>Room Status</CardTitle>
            <CardDescription>Current room distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={roomStatusData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} dataKey="value" paddingAngle={3}>
                  {roomStatusData.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bookings Chart + Recent */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Bookings Bar Chart */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Monthly Bookings</CardTitle>
            <CardDescription>Booking volume by month</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="bookings" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Bookings" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Bookings */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              Recent Bookings
            </CardTitle>
            <CardDescription>Latest reservations</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {recentBookings.map((booking) => (
                <div key={booking.id} className="flex items-center gap-4 px-6 py-3 hover:bg-muted/30 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                    {booking.roomNumber}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{booking.guestName}</p>
                    <p className="text-xs text-muted-foreground">{booking.bookingNumber} · {formatDate(booking.checkIn)}</p>
                  </div>
                  <StatusBadge status={booking.status} />
                  <span className="text-sm font-semibold text-right">{formatCurrency(booking.totalAmount)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Checked In", value: bookings.filter((b) => b.status === "checked-in").length, icon: CheckCircle, color: "text-emerald-600 bg-emerald-50" },
          { label: "Pending", value: bookings.filter((b) => b.status === "pending").length, icon: Clock, color: "text-yellow-600 bg-yellow-50" },
          { label: "Maintenance", value: rooms.filter((r) => r.status === "maintenance").length, icon: AlertCircle, color: "text-red-600 bg-red-50" },
          { label: "Cleaning", value: rooms.filter((r) => r.status === "cleaning").length, icon: BedDouble, color: "text-blue-600 bg-blue-50" },
        ].map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="card-hover">
            <CardContent className="flex items-center gap-4 p-4">
              <div className={`rounded-lg p-2 ${color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
