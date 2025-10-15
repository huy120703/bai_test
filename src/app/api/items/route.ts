// app/api/items/route.ts
import { NextResponse } from "next/server";
import { items as ITEMS } from "../../../lib/mockData";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const search = (url.searchParams.get("search") || "").toLowerCase();
  const category = url.searchParams.get("category") || "";
  const sort = url.searchParams.get("sort") || "latest";
  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "12");

  let filtered = ITEMS.filter((i) => i.title.toLowerCase().includes(search));
  if (category && category !== "all") filtered = filtered.filter((i) => i.category === category);

  if (sort === "trending") filtered = filtered.sort((a, b) => b.likes - a.likes);
  else filtered = filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  const result = filtered.slice(start, start + limit);

  return NextResponse.json({ items: result, page, totalPages, total });
}

export async function POST(request: Request) {
  const body = await request.json();
  const newItem = {
    id: String(Date.now()),
    title: body.title,
    image: body.image || `https://picsum.photos/seed/${Date.now()}/800/600`,
    category: body.category || "UI",
    tags: (body.tags || "").split(",").map((t: string) => t.trim()).filter(Boolean),
    description: body.description || "",
    author: { id: "me", name: "You" },
    likes: 0,
    createdAt: new Date().toISOString(),
  };
  ITEMS.unshift(newItem);
  return NextResponse.json(newItem);
}
