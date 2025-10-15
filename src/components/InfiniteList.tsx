// components/InfiniteList.tsx
"use client";

import { useEffect, useRef, useState } from "react";

type InfiniteListProps = {
  fetchNextPage: () => void;
  isLoading?: boolean;
  hasMore?: boolean;
  isError?: boolean;
  onRetry?: () => void;
};

export default function InfiniteList({ 
  fetchNextPage, 
  isLoading = false, 
  hasMore = true,
  isError = false,
  onRetry 
}: InfiniteListProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !hasMore || isLoading) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          fetchNextPage();
        }
      },
      { rootMargin: "200px" }
    );
    
    obs.observe(el);
    return () => obs.disconnect();
  }, [fetchNextPage, hasMore, isLoading]);

  if (isError && onRetry) {
    return (
      <div className="infinite-list-error">
        <p>Đã có lỗi xảy ra khi tải dữ liệu</p>
        <button className="infinite-list-retry" onClick={onRetry}>
          Thử lại
        </button>
      </div>
    );
  }

  if (!hasMore) {
    return (
      <div className="infinite-list-end">
        <p>🎉 Bạn đã xem hết tất cả nội dung!</p>
      </div>
    );
  }

  return (
    <div ref={ref} className="infinite-list-loader">
      {isLoading && (
        <>
          <div className="infinite-list-spinner" />
          <p className="infinite-list-text">Đang tải thêm...</p>
        </>
      )}
    </div>
  );
}