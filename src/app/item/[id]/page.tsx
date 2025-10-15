// app/item/[id]/page.tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { useOptimisticLike } from "../../../hooks/useOptimisticLike";

export default function ItemPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const { data, isLoading, isError } = useQuery({
    queryKey: ["item", id],
    queryFn: async () => {
      const res = await fetch(`/api/items/${id}`);
      if (!res.ok) throw new Error("Not found");
      return res.json();
    },
    staleTime: 1000 * 30,
  });

  const like = useOptimisticLike(id);

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p className="text-red-500">Lỗi khi tải item.</p>;

  return (
    <article className="max-w-3xl mx-auto p-4">
      <img src={data.image} alt={data.title} className="rounded-lg w-full mb-4" />
      <h1 className="text-2xl font-bold mb-2">{data.title}</h1>
      <p className="text-sm text-gray-500 mb-2">Tác giả: {data.author?.name}</p>
      <p className="mb-4">{data.description}</p>

      <div className="flex items-center gap-3">
        <button
          onClick={() => like.mutate()}
          className="btn-primary"
          aria-label="Like this item"
        >
          ❤️ {data.likes}
        </button>
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-semibold mb-3">Hình ảnh liên quan</h2>
        <RelatedList category={data.category} currentId={data.id} />
      </section>
    </article>
  );
}

function RelatedList({ category, currentId }: { category: string; currentId: string }) {
  const { data } = useQuery({
    queryKey: ["related", category],
    queryFn: async () => {
      const res = await fetch(`/api/items?category=${encodeURIComponent(category)}&limit=6&page=1`);
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    staleTime: 1000 * 60,
  });

  const items = data?.items?.filter((i: any) => i.id !== currentId) ?? [];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {items.map((it: any) => (
        <a key={it.id} href={`/item/${it.id}`} className="block rounded overflow-hidden">
          <img src={it.image} alt={it.title} className="w-full h-24 object-cover" />
          <p className="text-xs mt-1 truncate">{it.title}</p>
        </a>
      ))}
    </div>
  );
}
