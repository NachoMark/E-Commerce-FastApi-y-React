import { useQuery } from "@tanstack/react-query";
import { getProductById, getProducts } from "../api";

export const useProducts = (category?: string, search?: string) => {
  return useQuery({
    queryKey: ["products", category, search],
    queryFn: () => getProducts(category, search),
  });
};
export const useProduct = (id: number) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(Number(id)),
  });
};
