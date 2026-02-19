import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { vendorService } from '../utils/vendorService';
import { toast } from 'sonner';

export const vendorKeys = {
    all: ['vendors'] as const,
    lists: () => [...vendorKeys.all, 'list'] as const,
    list: (filters?: any) => [...vendorKeys.lists(), { filters }] as const,
    details: () => [...vendorKeys.all, 'detail'] as const,
    detail: (id: string) => [...vendorKeys.details(), id] as const,
    orders: (id: string) => [...vendorKeys.detail(id), 'orders'] as const,
    activities: (id: string) => [...vendorKeys.detail(id), 'activities'] as const,
    notes: (id: string) => [...vendorKeys.detail(id), 'notes'] as const,
};

export const useVendors = () => {
    return useQuery({
        queryKey: vendorKeys.list(),
        queryFn: vendorService.getAll,
    });
};

export const useVendorDetails = (id: string) => {
    return useQuery({
        queryKey: vendorKeys.detail(id),
        queryFn: () => vendorService.getById(id),
        enabled: !!id,
    });
};

export const useVendorOrders = (id: string) => {
    return useQuery({
        queryKey: vendorKeys.orders(id),
        queryFn: () => vendorService.getOrders(id),
        enabled: !!id,
    });
};

export const useVendorActivities = (id: string) => {
    return useQuery({
        queryKey: vendorKeys.activities(id),
        queryFn: () => vendorService.getActivities(id),
        enabled: !!id,
    });
};

export const useVendorNotes = (id: string) => {
    return useQuery({
        queryKey: vendorKeys.notes(id),
        queryFn: () => vendorService.getNotes(id),
        enabled: !!id,
    });
};

export const useVendorMutations = () => {
    const queryClient = useQueryClient();

    const updateStatus = useMutation({
        mutationFn: ({ id, status }: { id: string; status: string }) =>
            vendorService.updateStatus(id, status),
        onSuccess: (_, { id, status }) => {
            queryClient.invalidateQueries({ queryKey: vendorKeys.list() });
            queryClient.invalidateQueries({ queryKey: vendorKeys.detail(id) });
            toast.success(`Vendor status updated to ${status}`);
        },
        onError: () => toast.error("Failed to update status"),
    });

    const deleteVendor = useMutation({
        mutationFn: vendorService.deleteVendor,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: vendorKeys.list() });
            toast.success("Vendor deleted successfully");
        },
        onError: () => toast.error("Failed to delete vendor"),
    });

    const addNote = useMutation({
        mutationFn: ({ id, message }: { id: string; message: string }) =>
            vendorService.addNote(id, message),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: vendorKeys.notes(id) });
            toast.success("Note added successfully");
        },
        onError: () => toast.error("Failed to add note"),
    });

    return {
        updateStatus,
        deleteVendor,
        addNote,
    };
};
