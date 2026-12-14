
"use client";

import { create } from "zustand";
import axios from "axios";

// ==================== Types ====================

export type Customer = {
  id: string;
  name: string;
  phone?: string;
  address?: string;
  nationalId: string;
  password: string;
  economicCode?: string;
  createdAt?: string;
};

export type Admin = {
  id: string;
  name: string;
  nationalId: string;
  password: string;
  role: "admin";
};

export type Order = {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerPhone?: string;
  customerAddress?: string;
  date: string;
  status: string;
  productType: string;
  brand: string;
  thickness: number;
  width: number;
  unit: string;
  totalWeight: number;
  cutWeight: number;
  remainingWeight: number;
  unitPrice: number;
  paid: boolean;
  paymentDate: string | null;
  shipped: boolean;
  shippedDate: string | null;
  invoiceIssued: boolean;
  invoiceNumber?: string;
  invoiceDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export type InvoiceItem = {
  row: number;
  productType: string;
  brand: string;
  thickness: number;
  width: number;
  length: string;
  quantity: string;
  bundle: string;
  weight: number;
  cutType: string;
};

export type Invoice = {
  id: string;
  orderId: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  date: string;
  status: string;
  items: InvoiceItem[];
  totalItems: number;
  totalWeightInvoices: number;
  notes: string | null;
  createdAt: string;
  finalizedAt: string;
};

type AuthResult = {
  success: boolean;
  message: string;
};

// ==================== Store State ====================

type StoreState = {
  // کاربر عادی
  users: Customer[];
  currentUser: Customer | null;
  isAuthenticated: boolean;

  // ادمین
  adminUser: Admin | null;
  isAdminAuthenticated: boolean;

  // اطلاعات ادمین
  allCustomers: Customer[];
  allOrders: Order[];
  allInvoices: Invoice[];
  adminLoading: boolean;

  // عمومی
  loading: boolean;
  error: string | null;

  // توابع کاربر عادی
  fetchUsers: () => Promise<void>;
  login: (
    nationalId: string,
    password: string
  ) => Promise<AuthResult>;
  logout: () => void;
  setCurrentUser: (user: Customer) => void;

  // توابع ادمین
  adminLogin: (
    nationalId: string,
    password: string
  ) => Promise<AuthResult>;
  adminLogout: () => void;

  // دریافت اطلاعات ادمین
  fetchAdminData: () => Promise<void>;
};

// ==================== API URL ====================

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

// ==================== Zustand Store ====================

const useStore = create<StoreState>((set) => ({
  // ==================== Initial State ====================

  users: [],
  currentUser: null,
  isAuthenticated: false,

  adminUser: null,
  isAdminAuthenticated: false,

  allCustomers: [],
  allOrders: [],
  allInvoices: [],
  adminLoading: false,

  loading: false,
  error: null,

  // ==================== Normal User ====================

  fetchUsers: async () => {
    set({ loading: true, error: null });

    try {
      const res = await axios.get<Customer[]>(
        `${API_URL}/customers`
      );

      set({
        users: res.data,
        loading: false,
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "خطا در دریافت اطلاعات";

      set({
        error: message,
        loading: false,
      });
    }
  },

  // ==================== User Login ====================

  login: async (nationalId, password) => {
    set({ loading: true, error: null });

    try {
      const res = await axios.get<Customer[]>(
        `${API_URL}/customers`
      );

      const users = res.data;

      const user = users.find(
        (u) => u.nationalId === nationalId
      );

      if (!user) {
        set({ loading: false });

        return {
          success: false,
          message: "❌ کاربری با این کد ملی یافت نشد",
        };
      }

      if (user.password !== password) {
        set({ loading: false });

        return {
          success: false,
          message: "❌ رمز عبور اشتباه است",
        };
      }

      set({
        currentUser: user,
        isAuthenticated: true,
        loading: false,
        error: null,
      });

      localStorage.setItem("user", JSON.stringify(user));

      return {
        success: true,
        message: "✅ ورود موفق",
      };
    } catch (error: unknown) {
      set({
        loading: false,
        error: "خطا در ارتباط با سرور",
      });

      return {
        success: false,
        message: "❌ خطا در ارتباط با سرور",
      };
    }
  },

  // ==================== User Logout ====================

  logout: () => {
    set({
      currentUser: null,
      isAuthenticated: false,
    });

    localStorage.removeItem("user");
  },

  setCurrentUser: (user) => {
    set({
      currentUser: user,
      isAuthenticated: true,
    });
  },

  // ==================== Admin Login ====================

  adminLogin: async (nationalId, password) => {
    set({ loading: true, error: null });

    try {
      const res = await axios.get<Admin[]>(
        `${API_URL}/users`
      );

      const admins = res.data;

      const admin = admins.find(
        (u) =>
          u.nationalId === nationalId &&
          u.role === "admin"
      );

      if (!admin) {
        set({ loading: false });

        return {
          success: false,
          message: "❌ ادمینی با این کد ملی یافت نشد",
        };
      }

      if (admin.password !== password) {
        set({ loading: false });

        return {
          success: false,
          message: "❌ رمز عبور اشتباه است",
        };
      }

      set({
        adminUser: admin,
        isAdminAuthenticated: true,
        loading: false,
        error: null,
      });

      localStorage.setItem("admin", JSON.stringify(admin));

      return {
        success: true,
        message: "✅ ورود ادمین موفق",
      };
    } catch (error: unknown) {
      set({
        loading: false,
        error: "خطا در ارتباط با سرور",
      });

      return {
        success: false,
        message: "❌ خطا در ارتباط با سرور",
      };
    }
  },

  // ==================== Admin Logout ====================

  adminLogout: () => {
    set({
      adminUser: null,
      isAdminAuthenticated: false,
      allCustomers: [],
      allOrders: [],
      allInvoices: [],
    });

    localStorage.removeItem("admin");
  },

  // ==================== Fetch Admin Data ====================

  fetchAdminData: async () => {
    set({ adminLoading: true });

    try {
      const [
        customersRes,
        ordersRes,
        invoicesRes,
      ] = await Promise.all([
        axios.get<Customer[]>(`${API_URL}/customers`),
        axios.get<Order[]>(`${API_URL}/orders`),
        axios.get<Invoice[]>(`${API_URL}/invoice`),
      ]);

      set({
        allCustomers: customersRes.data,
        allOrders: ordersRes.data,
        allInvoices: invoicesRes.data,
        adminLoading: false,
      });
    } catch (error: unknown) {
      console.error("Error fetching admin data:", error);

      set({
        adminLoading: false,
      });
    }
  },
}));

export default useStore;
