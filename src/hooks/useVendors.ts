import { useQuery } from "@tanstack/react-query";
import { vendorService } from "../api/vendorService";

export const useVendors = () => {
  return useQuery({
    queryKey: ["vendors"],
    queryFn: vendorService.getAll,
  });
};
