// hooks/useInfiniteItems.ts
import { useInfiniteQuery } from "@tanstack/react-query";

type Params = { search?: string; category?: string; sort?: string; limit?: number };

async function fetchItems({ pageParam = 1, queryKey }: any) {
  const [, params] = queryKey;
  const { search = "", category = "all", sort = "latest", limit = 12 } = params as Params;
  const q = new URLSearchParams({
    search: search ?? "",
    category: category ?? "all",
    sort: sort ?? "latest",
    page: String(pageParam),
    limit: String(limit),
  });
  const res = await fetch(`/api/items?${q.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch items");
  return res.json();
}

export function useInfiniteItems(params: Params) {
  return useInfiniteQuery(["items", params], fetchItems, {
    getNextPageParam: (last: any) => (last.page < last.totalPages ? last.page + 1 : undefined),
    staleTime: 1000 * 30,
  });
}
