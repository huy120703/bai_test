// hooks/useOptimisticLike.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useOptimisticLike(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(`/api/items/${id}`, { method: "PATCH" });
      if (!res.ok) throw new Error("Failed to like");
      return res.json();
    },
    onMutate: async () => {
      await qc.cancelQueries(["item", id]);
      const previousItem = qc.getQueryData(["item", id]);
      qc.setQueryData(["item", id], (old: any) => ({ ...old, likes: (old?.likes ?? 0) + 1 }));

      // update lists (infinite queries)
      const listQueries = qc.getQueriesData({ queryKey: ["items"] });
      listQueries.forEach(([key, data]) => {
        if (!data) return;
        qc.setQueryData(key, (old: any) => {
          if (!old) return old;
          return {
            ...old,
            pages: old.pages.map((p: any) => ({
              ...p,
              items: p.items.map((it: any) => (it.id === id ? { ...it, likes: (it.likes ?? 0) + 1 } : it)),
            })),
          };
        });
      });

      return { previousItem };
    },
    onError: (_err, _vars, context: any) => {
      if (context?.previousItem) qc.setQueryData(["item", id], context.previousItem);
    },
    onSettled: () => {
      qc.invalidateQueries(["item", id]);
      qc.invalidateQueries(["items"]);
    },
  });
}
