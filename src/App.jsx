import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";

// Auth
import LoginPage from "@/features/auth/LoginPage";
import RegisterPage from "@/features/auth/RegisterPage";
import { AdminGuard, CustomerGuard } from "@/features/auth/Guards";

// Public home
const HomePage = lazy(() => import("@/features/home/HomePage"));

// Layouts
import { AdminSidebar } from "@/components/shared/AdminSidebar";
import { CustomerNavbar } from "@/components/shared/CustomerNavbar";

// Loading
import { LoadingSpinner } from "@/components/shared/ui";

// Seed data
import { storage } from "@/services/storage";
import {
  mockRooms, mockBookings, mockGuests, mockStaff,
  mockHousekeeping, mockInventory, mockPayments,
  mockSettings, mockCustomerProfile,
} from "@/data/mockData";

// Lazy-loaded admin pages
const AdminDashboard = lazy(() => import("@/features/dashboard/AdminDashboard"));
const AdminRoomsPage = lazy(() => import("@/features/rooms/AdminRoomsPage"));
const AdminBookingsPage = lazy(() => import("@/features/bookings/AdminBookingsPage"));
const AdminGuestsPage = lazy(() => import("@/features/guests/AdminGuestsPage"));
const AdminStaffPage = lazy(() => import("@/features/staff/AdminStaffPage"));
const AdminHousekeepingPage = lazy(() => import("@/features/housekeeping/AdminHousekeepingPage"));
const AdminInventoryPage = lazy(() => import("@/features/inventory/AdminInventoryPage"));
const AdminPaymentsPage = lazy(() => import("@/features/payments/AdminPaymentsPage"));
const AdminSettingsPage = lazy(() => import("@/features/settings/AdminSettingsPage"));

// Lazy-loaded customer pages
const CustomerDashboard = lazy(() => import("@/features/dashboard/CustomerDashboard"));
const CustomerRoomsPage = lazy(() => import("@/features/rooms/CustomerRoomsPage"));
const RoomDetailPage = lazy(() => import("@/features/rooms/RoomDetailPage"));
const CustomerBookingsPage = lazy(() => import("@/features/bookings/CustomerBookingsPage"));
const CustomerProfilePage = lazy(() => import("@/features/profile/CustomerProfilePage"));

function PageLoader() {
  return <LoadingSpinner className="h-full min-h-[300px]" />;
}

function AdminLayout({ children }) {
  return (
    <AdminGuard>
      <AdminSidebar>
        <div className="page-fade-in">
          <Suspense fallback={<PageLoader />}>{children}</Suspense>
        </div>
      </AdminSidebar>
    </AdminGuard>
  );
}

function CustomerLayout({ children }) {
  return (
    <CustomerGuard>
      <CustomerNavbar>
        <div className="page-fade-in">
          <Suspense fallback={<PageLoader />}>{children}</Suspense>
        </div>
      </CustomerNavbar>
    </CustomerGuard>
  );
}

function seedData() {
  storage.rooms.seed(mockRooms);
  storage.bookings.seed(mockBookings);
  storage.guests.seed(mockGuests);
  storage.staff.seed(mockStaff);
  storage.housekeeping.seed(mockHousekeeping);
  storage.inventory.seed(mockInventory);
  storage.payments.seed(mockPayments);
  storage.settings.seed(mockSettings);
  storage.customerProfile.seed(mockCustomerProfile);
}

export default function App() {
  useEffect(() => {
    seedData();
  }, []);

  return (
    <BrowserRouter>
      <Toaster position="bottom-right" richColors closeButton duration={2000} />
      <Routes>
        {/* Public home */}
        <Route path="/" element={<Suspense fallback={<PageLoader />}><HomePage /></Suspense>} />

        {/* Auth routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Admin routes */}
        <Route path="/admin/dashboard" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
        <Route path="/admin/rooms" element={<AdminLayout><AdminRoomsPage /></AdminLayout>} />
        <Route path="/admin/bookings" element={<AdminLayout><AdminBookingsPage /></AdminLayout>} />
        <Route path="/admin/guests" element={<AdminLayout><AdminGuestsPage /></AdminLayout>} />
        <Route path="/admin/staff" element={<AdminLayout><AdminStaffPage /></AdminLayout>} />
        <Route path="/admin/housekeeping" element={<AdminLayout><AdminHousekeepingPage /></AdminLayout>} />
        <Route path="/admin/inventory" element={<AdminLayout><AdminInventoryPage /></AdminLayout>} />
        <Route path="/admin/payments" element={<AdminLayout><AdminPaymentsPage /></AdminLayout>} />
        <Route path="/admin/settings" element={<AdminLayout><AdminSettingsPage /></AdminLayout>} />

        {/* Customer routes */}
        <Route path="/customer/dashboard" element={<CustomerLayout><CustomerDashboard /></CustomerLayout>} />
        <Route path="/customer/rooms" element={<CustomerLayout><CustomerRoomsPage /></CustomerLayout>} />
        <Route path="/customer/rooms/:id" element={<CustomerLayout><RoomDetailPage /></CustomerLayout>} />
        <Route path="/customer/bookings" element={<CustomerLayout><CustomerBookingsPage /></CustomerLayout>} />
        <Route path="/customer/profile" element={<CustomerLayout><CustomerProfilePage /></CustomerLayout>} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
