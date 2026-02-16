import { useMutation, useQueryClient } from "@tanstack/react-query";
import { vendorService } from "../api/vendorService";
import toast from "react-hot-toast";
import type { Vendor, VendorStatus } from "../types/vendor";

export const useVendorStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: VendorStatus;
    }) => vendorService.updateStatus(id, status),

    // 🔥 Optimistic Update
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: ["vendors"] });

      const previous =
        queryClient.getQueryData<Vendor[]>(["vendors"]);

      queryClient.setQueryData<Vendor[]>(
        ["vendors"],
        (old) =>
          old?.map((v) =>
            v.id === id ? { ...v, status } : v
          ) ?? []
      );

      return { previous };
    },

    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(
          ["vendors"],
          context.previous
        );
      }
      toast.error("Status update failed ❌");
    },

    onSuccess: () => {
      toast.success("Status updated successfully ✅");
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["vendors"],
      });
    },
  });
};