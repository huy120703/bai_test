// lib/types.ts
export type Author = {
  id: string;
  name: string;
  avatar?: string;
};

export type Item = {
  id: string;
  title: string;
  image?: string;
  category: string;
  tags: string[];
  description?: string;
  author: Author;
  likes: number;
  createdAt: string;
};
