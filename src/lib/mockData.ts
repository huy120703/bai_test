// lib/mockData.ts
import type { Item } from "./types";

export const items: Item[] = Array.from({ length: 60 }).map((_, i) => ({
  id: String(i + 1),
  title: `Design ${i + 1}`,
  category: i % 3 === 0 ? "UI" : i % 3 === 1 ? "Illustration" : "Photo",
  image: `https://picsum.photos/seed/explore-${i}/800/600`,
  tags: ["tag1", "tag2"],
  description: `Mô tả cho ảnh ${i + 1}`,
  author: { id: "author1", name: "Huy Nguyễn", avatar: `https://i.pravatar.cc/150?img=${i + 10}` },
  likes: Math.floor(Math.random() * 200),
  createdAt: new Date(Date.now() - i * 1000 * 60 * 60 * 24).toISOString(),
}));
