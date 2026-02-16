import { useQuery } from "@tanstack/react-query";
import { vendorService } from "../api/vendorService";

export const useVendorActivities = (id: string) => {
  return useQuery({
    queryKey: ["activities", id],
    queryFn: () => vendorService.getActivities(id),
    enabled: !!id,
  });
};