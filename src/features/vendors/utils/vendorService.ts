import { axiosInstance } from '@/api/axiosInstance';
import type { Vendor } from '../types/vendor.types';
import type { Order } from '../types/order';
import type { Activity } from '../types/activity';
import type { Note } from '../types/note';

export const vendorService = {
    getAll: async () => {
        const { data } = await axiosInstance.get<Vendor[]>('/vendors');
        return data;
    },

    getById: async (id: string) => {
        const { data } = await axiosInstance.get<Vendor>(`/vendors/${id}`);
        return data;
    },

    updateStatus: async (id: string, status: string) => {
        const { data } = await axiosInstance.patch<Vendor>(`/vendors/${id}/status`, { status });
        return data;
    },

    bulkUpdateStatus: async (ids: string[], status: string) => {
        const { data } = await axiosInstance.patch<{ success: boolean }>('/vendors/bulk-status', {
            ids,
            status,
        });
        return data;
    },

    getOrders: async (id: string) => {
        const { data } = await axiosInstance.get<Order[]>(`/vendors/${id}/orders`);
        return data;
    },

    getActivities: async (id: string) => {
        const { data } = await axiosInstance.get<Activity[]>(`/vendors/${id}/activities`);
        return data;
    },

    addNote: async (id: string, message: string) => {
        const { data } = await axiosInstance.post<Note>(`/vendors/${id}/notes`, { message });
        return data;
    },

    getNotes: async (id: string) => {
        const { data } = await axiosInstance.get<Note[]>(`/vendors/${id}/notes`);
        return data;
    },

    deleteVendor: async (id: string) => {
        const { data } = await axiosInstance.delete<{ success: boolean }>(`/vendors/${id}`);
        return data;
    },
};
