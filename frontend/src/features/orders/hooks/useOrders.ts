import { useQuery } from "@tanstack/react-query";
import { getMyOrders } from "../api";

export const useOrders = () => {
  return useQuery({
    queryKey: ["my-orders"],
    queryFn: getMyOrders,
  });
};
