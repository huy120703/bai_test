// app/api/items/[id]/route.ts
import { NextResponse } from "next/server";
import { items as ITEMS } from "../../../../lib/mockData";

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const item = ITEMS.find((i) => i.id === params.id);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(item);
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const item = ITEMS.find((i) => i.id === params.id);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  item.likes += 1;
  return NextResponse.json(item);
}
