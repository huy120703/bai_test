// components/Card.tsx
import Link from "next/link";

type Item = {
  id: string;
  title: string;
  image?: string;
  category?: string;
  likes?: number;
};

export default function Card({ item }: { item: Item }) {
  return (
    <Link
      href={`/item/${item.id}`}
      className="card-hover rounded-xl overflow-hidden bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 block"
      aria-label={`Xem chi tiết ${item.title}`}
    >
      <div className="card-image-container relative w-full h-64">
        <img
          src={item.image || "/placeholder-image.jpg"}
          alt={item.title}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = "/placeholder-image.jpg";
          }}
        />
        <div className="card-overlay" />
        
        {/* Category badge */}
        {item.category && (
          <div className="card-category">
            {item.category}
          </div>
        )}
        
        {/* Likes badge */}
        <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
          ❤️ {item.likes ?? 0}
        </div>
      </div>
      
      <div className="card-content p-4">
        <h3 className="card-title font-semibold text-gray-900 dark:text-white mb-2">
          {item.title}
        </h3>
        <div className="flex items-center justify-between">
          <span className="card-likes text-sm">
            <span className="text-red-500">♥</span>
            {item.likes ?? 0} lượt thích
          </span>
          <span className="text-xs text-blue-600 dark:text-blue-400 font-medium hover:underline">
            Xem ngay →
          </span>
        </div>
      </div>
    </Link>
  );
}