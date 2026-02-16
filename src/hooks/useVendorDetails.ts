import { useQuery } from "@tanstack/react-query";
import { vendorService } from "../api/vendorService";

export const useVendorDetails = (id: string) => {
  return useQuery({
    queryKey: ["vendor", id],
    queryFn: () => vendorService.getById(id),
    enabled: !!id,
  });
};