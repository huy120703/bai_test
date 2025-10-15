// app/page.tsx
"use client";

import { useState, useEffect, useMemo } from "react";
import { Search as SearchIcon, Loader2, Filter, X } from "lucide-react";
import { useInfiniteItems } from "../hooks/useInfiniteItems";
import InfiniteList from "../components/InfiniteList";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";
import FilterSelect from "../components/FilterSelect";

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<"latest" | "trending">("latest");

  const params = useMemo(() => ({ search, category, sort, limit: 12 }), [
    search,
    category,
    sort,
  ]);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
    refetch,
  } = useInfiniteItems(params);

  const items = data?.pages?.flatMap((p: any) => p.items) ?? [];
  const totalItems = data?.pages?.[0]?.totalCount ?? 0;

  useEffect(() => {
    refetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, category, sort]);

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setSort("latest");
  };

  const hasActiveFilters = search || category !== "all";

  return (
    <div className="explore-container">
      {/* Header */}
      <div className="explore-header">
        <h1 className="explore-title">Khám Phá Gallery</h1>
        <p className="explore-subtitle">
          Khám phá bộ sưu tập hình ảnh và thiết kế tuyệt đẹp từ cộng đồng
        </p>
      </div>

      {/* Search and Filters */}
      <div className="explore-controls">
        <div className="controls-top">
          <SearchBar value={search} onChange={(v) => setSearch(v)} />
          
          <div className="filters-group">
            <FilterSelect value={category} onChange={(v) => setCategory(v)} />
            <select
              aria-label="Sắp xếp"
              className="sort-select"
              value={sort}
              onChange={(e) =>
                setSort(e.target.value === "trending" ? "trending" : "latest")
              }
            >
              <option value="latest">Mới nhất</option>
              <option value="trending">Xu hướng</option>
            </select>
          </div>
        </div>

        {/* Active Filters */}
        {hasActiveFilters && (
          <div className="controls-bottom">
            <div className="active-filters">
              <span className="results-info">
                {totalItems} kết quả
              </span>
              
              {search && (
                <div className="filter-tag">
                  <span>Tìm kiếm: "{search}"</span>
                  <button 
                    className="filter-tag-remove"
                    onClick={() => setSearch("")}
                    aria-label="Xóa tìm kiếm"
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
              
              {category !== "all" && (
                <div className="filter-tag">
                  <span>Danh mục: {category}</span>
                  <button 
                    className="filter-tag-remove"
                    onClick={() => setCategory("all")}
                    aria-label="Xóa danh mục"
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
            </div>
            
            <button 
              className="clear-filters"
              onClick={clearFilters}
            >
              Xóa tất cả bộ lọc
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      {status === "loading" ? (
        <div className="skeleton-grid">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton skeleton-image" />
              <div className="skeleton skeleton-text" />
              <div className="skeleton skeleton-text short" />
            </div>
          ))}
        </div>
      ) : status === "error" ? (
        <div className="error-state">
          <div className="error-icon">
            <X size={32} />
          </div>
          <h2 className="error-title">Đã xảy ra lỗi</h2>
          <p className="error-message">
            Không thể tải dữ liệu. Vui lòng thử lại sau.
          </p>
          <button onClick={() => refetch()} className="btn-secondary">
            Thử lại
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <SearchIcon size={32} />
          </div>
          <h2 className="empty-title">Không tìm thấy kết quả</h2>
          <p className="empty-message">
            {hasActiveFilters 
              ? "Thử điều chỉnh bộ lọc hoặc từ khóa tìm kiếm của bạn."
              : "Hiện chưa có nội dung nào. Hãy là người đầu tiên đóng góp!"
            }
          </p>
          {hasActiveFilters && (
            <button onClick={clearFilters} className="btn-secondary">
              Xóa bộ lọc
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="grid-responsive">
            {items.map((item: any) => (
              <Card key={item.id} item={item} />
            ))}
          </div>

          <div className="loading-spinner">
            {isFetchingNextPage && <div className="spinner" />}
          </div>

          {/* Infinite scroll trigger */}
          {hasNextPage && <InfiniteList fetchNextPage={fetchNextPage} />}
        </>
      )}
    </div>
  );
}