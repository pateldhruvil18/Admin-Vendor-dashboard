import { useQuery } from "@tanstack/react-query";
import { vendorService } from "../api/vendorService";

export const useVendorOrders = (id: string) => {
  return useQuery({
    queryKey: ["orders", id],
    queryFn: () => vendorService.getOrders(id),
    enabled: !!id,
  });
};