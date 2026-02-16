import type { Vendor } from "../types/vendor";
import type { Order } from "../types/order";
import type { Activity } from "../types/activity";
import type { Note } from "../types/note";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

/* 🔹 Helper for error handling */
const handleResponse = async <T>(res: Response): Promise<T> => {
  if (!res.ok) {
    const error = await res.text();
    throw new Error(error || "Something went wrong");
  }
  return res.json();
};

export const vendorService = {
  /* ---------------- Vendors ---------------- */

  getAll: async (): Promise<Vendor[]> => {
    const res = await fetch(`${BASE_URL}/vendors`);
    return handleResponse<Vendor[]>(res);
  },

  getById: async (id: string): Promise<Vendor> => {
    const res = await fetch(`${BASE_URL}/vendors/${id}`);
    return handleResponse<Vendor>(res);
  },

  updateStatus: async (
    id: string,
    status: string
  ): Promise<Vendor> => {
    const res = await fetch(
      `${BASE_URL}/vendors/${id}/status`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      }
    );

    return handleResponse<Vendor>(res);
  },

  /* 🔥 BONUS: Bulk Update */
  bulkUpdateStatus: async (
    ids: string[],
    status: string
  ): Promise<{ success: boolean }> => {
    const res = await fetch(
      `${BASE_URL}/vendors/bulk-status`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids, status }),
      }
    );

    return handleResponse<{ success: boolean }>(res);
  },

  /* ---------------- Orders ---------------- */

  getOrders: async (id: string): Promise<Order[]> => {
    const res = await fetch(
      `${BASE_URL}/vendors/${id}/orders`
    );
    return handleResponse<Order[]>(res);
  },

  /* ---------------- Activity ---------------- */

  getActivities: async (
    id: string
  ): Promise<Activity[]> => {
    const res = await fetch(
      `${BASE_URL}/vendors/${id}/activities`
    );
    return handleResponse<Activity[]>(res);
  },

  /* ---------------- Notes ---------------- */

  addNote: async (
    id: string,
    message: string
  ): Promise<Note> => {
    const res = await fetch(
      `${BASE_URL}/vendors/${id}/notes`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      }
    );

    return handleResponse<Note>(res);
  },

  getNotes: async (id: string): Promise<Note[]> => {
    const res = await fetch(
      `${BASE_URL}/vendors/${id}/notes`
    );
    return handleResponse<Note[]>(res);
  },
  deleteVendor: async (id: string): Promise<{ success: boolean }> => {
    const res = await fetch(`${BASE_URL}/vendors/${id}`, {
      method: "DELETE",
    });

    return handleResponse<{ success: boolean }>(res);
  },
};