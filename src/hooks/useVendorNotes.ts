import { useQuery } from "@tanstack/react-query";
import { vendorService } from "../api/vendorService";

export const useVendorNotes = (id: string) => {
  return useQuery({
    queryKey: ["notes", id],
    queryFn: () => vendorService.getNotes(id),
    enabled: !!id,
  });
};