import { http } from "./http";
import type { PaginatedResponse, Product } from "../types/products";

export async function getProducts(params: {
  page: number;
  pageSize: number;
  search?: string;
}) {
  const { page, pageSize, search } = params;

  const res = await http.get<PaginatedResponse<Product>>("/json/v1/1/search.php", {
    params: {
      page,
      page_size: pageSize,
      ...(search ? { search } : {}),
    },
  });

  return res.data;
}