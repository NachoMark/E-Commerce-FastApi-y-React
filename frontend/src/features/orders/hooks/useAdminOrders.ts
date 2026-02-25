import { useQuery } from "@tanstack/react-query";
import { getAllOrdersAdmin } from "../api";

export const useAdminOrders = () => {
  return useQuery({
    queryKey: ["admin-orders"],
    queryFn: getAllOrdersAdmin,
  });
};