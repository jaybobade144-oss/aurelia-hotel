import { generateToken, verifyToken } from "@/lib/jwt";

// localStorage service — all CRUD operations with automatic serialization & token validation
const KEYS = {
  AUTH: "hms_auth",
  ROOMS: "hms_rooms",
  BOOKINGS: "hms_bookings",
  GUESTS: "hms_guests",
  STAFF: "hms_staff",
  HOUSEKEEPING: "hms_housekeeping",
  INVENTORY: "hms_inventory",
  PAYMENTS: "hms_payments",
  SETTINGS: "hms_settings",
  FAVORITES: "hms_favorites",
  CUSTOMER_PROFILE: "hms_customer_profile",
};

function get(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

function set(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function remove(key) {
  localStorage.removeItem(key);
}

// Generic collection operations
function getAll(key) {
  return get(key) || [];
}

function getById(key, id) {
  const items = getAll(key);
  return items.find((item) => item.id === id) || null;
}

function create(key, item) {
  const items = getAll(key);
  const newItem = { ...item, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
  items.push(newItem);
  set(key, items);
  return newItem;
}

function update(key, id, updates) {
  const items = getAll(key);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;
  items[index] = { ...items[index], ...updates, updatedAt: new Date().toISOString() };
  set(key, items);
  return items[index];
}

function deleteItem(key, id) {
  const items = getAll(key);
  const filtered = items.filter((item) => item.id !== id);
  set(key, filtered);
  return true;
}

function seed(key, data) {
  const existing = get(key);
  if (!existing || existing.length === 0) {
    set(key, data);
  }
}

// Auth with JWT security token
const auth = {
  getSession: () => {
    const sessionData = get(KEYS.AUTH);
    if (!sessionData || !sessionData.token) return null;

    // Verify token validity & expiration
    const claims = verifyToken(sessionData.token);
    if (!claims) {
      remove(KEYS.AUTH); // Expired or invalid token teardown
      return null;
    }

    return {
      role: claims.role,
      email: claims.sub,
      token: sessionData.token,
      loginTime: sessionData.loginTime,
    };
  },

  setSession: (role, email = null) => {
    const userEmail = email || (role === "admin" ? "admin@luminagrand.com" : "guest@luminagrand.com");
    const token = generateToken({ sub: userEmail, role });
    const sessionData = {
      token,
      role,
      email: userEmail,
      loginTime: new Date().toISOString(),
    };
    set(KEYS.AUTH, sessionData);
    return sessionData;
  },

  clearSession: () => {
    remove(KEYS.AUTH);
  },

  verifyToken: (token) => verifyToken(token),
};

// Rooms
const rooms = {
  getAll: () => getAll(KEYS.ROOMS),
  getById: (id) => getById(KEYS.ROOMS, id),
  create: (room) => create(KEYS.ROOMS, room),
  update: (id, updates) => update(KEYS.ROOMS, id, updates),
  delete: (id) => deleteItem(KEYS.ROOMS, id),
  seed: (data) => seed(KEYS.ROOMS, data),
};

// Bookings (with Customer Isolation helper)
const bookings = {
  getAll: () => getAll(KEYS.BOOKINGS),
  getById: (id) => getById(KEYS.BOOKINGS, id),
  getByCustomerEmail: (email) => {
    const all = getAll(KEYS.BOOKINGS);
    if (!email) return all;
    // Filter customer-owned bookings by guestEmail, customer flag, or guestName
    return all.filter(
      (b) =>
        b.guestEmail?.toLowerCase() === email.toLowerCase() ||
        b.guestId === "customer" ||
        b.isCustomerBooking === true
    );
  },
  create: (booking) => create(KEYS.BOOKINGS, booking),
  update: (id, updates) => update(KEYS.BOOKINGS, id, updates),
  delete: (id) => deleteItem(KEYS.BOOKINGS, id),
  seed: (data) => seed(KEYS.BOOKINGS, data),
};

// Guests
const guests = {
  getAll: () => getAll(KEYS.GUESTS),
  getById: (id) => getById(KEYS.GUESTS, id),
  create: (guest) => create(KEYS.GUESTS, guest),
  update: (id, updates) => update(KEYS.GUESTS, id, updates),
  delete: (id) => deleteItem(KEYS.GUESTS, id),
  seed: (data) => seed(KEYS.GUESTS, data),
};

// Staff
const staff = {
  getAll: () => getAll(KEYS.STAFF),
  getById: (id) => getById(KEYS.STAFF, id),
  create: (member) => create(KEYS.STAFF, member),
  update: (id, updates) => update(KEYS.STAFF, id, updates),
  delete: (id) => deleteItem(KEYS.STAFF, id),
  seed: (data) => seed(KEYS.STAFF, data),
};

// Housekeeping
const housekeeping = {
  getAll: () => getAll(KEYS.HOUSEKEEPING),
  getById: (id) => getById(KEYS.HOUSEKEEPING, id),
  create: (task) => create(KEYS.HOUSEKEEPING, task),
  update: (id, updates) => update(KEYS.HOUSEKEEPING, id, updates),
  delete: (id) => deleteItem(KEYS.HOUSEKEEPING, id),
  seed: (data) => seed(KEYS.HOUSEKEEPING, data),
};

// Inventory
const inventory = {
  getAll: () => getAll(KEYS.INVENTORY),
  getById: (id) => getById(KEYS.INVENTORY, id),
  create: (item) => create(KEYS.INVENTORY, item),
  update: (id, updates) => update(KEYS.INVENTORY, id, updates),
  delete: (id) => deleteItem(KEYS.INVENTORY, id),
  seed: (data) => seed(KEYS.INVENTORY, data),
};

// Payments
const payments = {
  getAll: () => getAll(KEYS.PAYMENTS),
  getById: (id) => getById(KEYS.PAYMENTS, id),
  create: (payment) => create(KEYS.PAYMENTS, payment),
  update: (id, updates) => update(KEYS.PAYMENTS, id, updates),
  delete: (id) => deleteItem(KEYS.PAYMENTS, id),
  seed: (data) => seed(KEYS.PAYMENTS, data),
};

// Settings
const settings = {
  get: () => get(KEYS.SETTINGS),
  set: (data) => set(KEYS.SETTINGS, data),
  seed: (data) => {
    const existing = get(KEYS.SETTINGS);
    if (!existing) set(KEYS.SETTINGS, data);
  },
};

// Favorites (customer)
const favorites = {
  getAll: () => getAll(KEYS.FAVORITES),
  toggle: (roomId) => {
    const favs = getAll(KEYS.FAVORITES);
    const idx = favs.indexOf(roomId);
    if (idx === -1) {
      favs.push(roomId);
    } else {
      favs.splice(idx, 1);
    }
    set(KEYS.FAVORITES, favs);
    return favs;
  },
  isFavorite: (roomId) => getAll(KEYS.FAVORITES).includes(roomId),
};

// Customer profile
const customerProfile = {
  get: () => get(KEYS.CUSTOMER_PROFILE),
  set: (data) => set(KEYS.CUSTOMER_PROFILE, { ...data, updatedAt: new Date().toISOString() }),
  seed: (data) => {
    const existing = get(KEYS.CUSTOMER_PROFILE);
    if (!existing) set(KEYS.CUSTOMER_PROFILE, data);
  },
};

export const storage = {
  auth,
  rooms,
  bookings,
  guests,
  staff,
  housekeeping,
  inventory,
  payments,
  settings,
  favorites,
  customerProfile,
};
