import { useMutation, useQueryClient } from "@tanstack/react-query";
import { vendorService } from "../api/vendorService";
import toast from "react-hot-toast";
import type { Vendor } from "../types/vendor";

export const useVendorDelete = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      vendorService.deleteVendor(id),

    // 🔥 Optimistic Update
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["vendors"] });

      const previous =
        queryClient.getQueryData<Vendor[]>(["vendors"]);

      queryClient.setQueryData<Vendor[]>(
        ["vendors"],
        (old = []) => old.filter((v) => v.id !== id)
      );

      return { previous };
    },

    onError: (_err, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(
          ["vendors"],
          context.previous
        );
      }
      toast.error("Delete failed");
    },

    onSuccess: () => {
      toast.success("Vendor deleted");
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["vendors"],
      });
    },
  });
};