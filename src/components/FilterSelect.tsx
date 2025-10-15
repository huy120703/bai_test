// components/FilterSelect.tsx
export default function FilterSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="filter-container">
      <select
        aria-label="Lọc theo danh mục"
        className="filter-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="all">Tất cả danh mục</option>
        <option value="UI">Thiết kế UI</option>
        <option value="Illustration">Minh họa</option>
        <option value="Photo">Nhiếp ảnh</option>
      </select>
    </div>
  );
}