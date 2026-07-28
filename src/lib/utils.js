import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatDate(date) {
  if (!date) return "—";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

export function formatDatetime(date) {
  if (!date) return "—";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function calculateNights(checkIn, checkOut) {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = end.getTime() - start.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function getStatusColor(status) {
  const statusMap = {
    available: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
    occupied: "bg-blue-500/10 text-blue-600 border-blue-200",
    maintenance: "bg-yellow-500/10 text-yellow-600 border-yellow-200",
    cleaning: "bg-purple-500/10 text-purple-600 border-purple-200",
    confirmed: "bg-blue-500/10 text-blue-600 border-blue-200",
    pending: "bg-yellow-500/10 text-yellow-600 border-yellow-200",
    cancelled: "bg-red-500/10 text-red-600 border-red-200",
    "checked-in": "bg-emerald-500/10 text-emerald-600 border-emerald-200",
    "checked-out": "bg-gray-500/10 text-gray-600 border-gray-200",
    completed: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
    paid: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
    unpaid: "bg-red-500/10 text-red-600 border-red-200",
    partial: "bg-yellow-500/10 text-yellow-600 border-yellow-200",
    active: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
    inactive: "bg-gray-500/10 text-gray-600 border-gray-200",
    "on-leave": "bg-yellow-500/10 text-yellow-600 border-yellow-200",
    low: "bg-yellow-500/10 text-yellow-600 border-yellow-200",
    critical: "bg-red-500/10 text-red-600 border-red-200",
    normal: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
  };
  return statusMap[status] || "bg-gray-500/10 text-gray-600 border-gray-200";
}

export function paginate(data, page, pageSize) {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return {
    data: data.slice(start, end),
    total: data.length,
    totalPages: Math.ceil(data.length / pageSize),
    currentPage: page,
    pageSize,
  };
}

export function sortData(data, key, direction) {
  if (!key) return data;
  return [...data].sort((a, b) => {
    let aVal = a[key];
    let bVal = b[key];
    if (typeof aVal === "string") aVal = aVal.toLowerCase();
    if (typeof bVal === "string") bVal = bVal.toLowerCase();
    if (aVal < bVal) return direction === "asc" ? -1 : 1;
    if (aVal > bVal) return direction === "asc" ? 1 : -1;
    return 0;
  });
}

export function filterData(data, searchTerm, searchKeys) {
  if (!searchTerm) return data;
  const term = searchTerm.toLowerCase();
  return data.filter((item) =>
    searchKeys.some((key) => {
      const val = item[key];
      return val && String(val).toLowerCase().includes(term);
    })
  );
}
