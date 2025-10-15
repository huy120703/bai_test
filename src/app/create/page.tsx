// app/create/page.tsx
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState, useRef } from "react";
import { Upload, Image as ImageIcon, Loader2, CheckCircle } from "lucide-react";

const schema = z.object({
  title: z.string().min(1, "Tiêu đề không được để trống"),
  image: z.string().url("URL hình ảnh không hợp lệ").optional().or(z.literal('')),
  category: z.string().min(1, "Vui lòng chọn danh mục"),
  tags: z.string().optional(),
  description: z.string().max(500, "Mô tả không được quá 500 ký tự").optional(),
});

type FormData = z.infer<typeof schema>;

export default function CreatePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<FormData>({ 
    resolver: zodResolver(schema),
    defaultValues: {
      category: "",
      tags: "",
      description: ""
    }
  });

  const descriptionValue = watch("description") || "";
  const imageValue = watch("image");

  // Xử lý image preview
  useState(() => {
    if (imageValue) {
      setImagePreview(imageValue);
    }
  });

  const handleImageUrlChange = (url: string) => {
    setValue("image", url);
    setImagePreview(url);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Trong thực tế, bạn sẽ upload file lên server và lấy URL
      // Ở đây chúng ta tạo URL tạm thời cho preview
      const objectUrl = URL.createObjectURL(file);
      setImagePreview(objectUrl);
      // Giả sử chúng ta có URL sau khi upload
      // setValue("image", "https://example.com/uploaded-image.jpg");
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  async function onSubmit(data: FormData) {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        throw new Error("Lỗi khi tạo item");
      }
      
      const created = await res.json();
      setShowSuccess(true);
      
      // Chuyển hướng sau 2 giây
      setTimeout(() => {
        router.push(`/item/${created.id}`);
      }, 2000);
      
    } catch (error) {
      alert("Có lỗi xảy ra khi tạo hình ảnh. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="create-container">
      <div className="create-header">
        <h1 className="create-title">Thêm Hình Ảnh Mới</h1>
        <p className="create-subtitle">
          Chia sẻ hình ảnh và thiết kế của bạn với cộng đồng
        </p>
      </div>

      {showSuccess && (
        <div className="form-success">
          <CheckCircle size={20} />
          <span>Hình ảnh đã được tạo thành công! Đang chuyển hướng...</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="create-form">
        <div className="form-group">
          <label className="form-label form-label-required">
            Tiêu đề
          </label>
          <input 
            {...register("title")} 
            className={`form-input ${errors.title ? 'error' : ''}`}
            placeholder="Nhập tiêu đề cho hình ảnh của bạn..."
          />
          {errors.title && <span className="form-error">{errors.title.message}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">
            URL Hình Ảnh
          </label>
          <input 
            {...register("image")} 
            className={`form-input ${errors.image ? 'error' : ''}`}
            placeholder="https://example.com/image.jpg"
            onChange={(e) => handleImageUrlChange(e.target.value)}
          />
          {errors.image && <span className="form-error">{errors.image.message}</span>}

          {/* File Upload Alternative */}
          <div className="file-upload-area" onClick={triggerFileInput}>
            <Upload className="file-upload-icon" />
            <div className="file-upload-text">Hoặc tải lên từ máy tính</div>
            <div className="file-upload-hint">Click để chọn file (JPG, PNG, GIF)</div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              className="hidden"
            />
          </div>

          {/* Image Preview */}
          {imagePreview && (
            <div className="image-preview-container">
              <div className="image-preview has-image">
                <img src={imagePreview} alt="Preview" />
              </div>
            </div>
          )}
        </div>

        <div className="form-group">
          <label className="form-label form-label-required">
            Danh mục
          </label>
          <select 
            {...register("category")} 
            className={`form-select ${errors.category ? 'error' : ''}`}
          >
            <option value="">Chọn danh mục</option>
            <option value="UI">Thiết kế UI</option>
            <option value="Illustration">Minh họa</option>
            <option value="Photo">Nhiếp ảnh</option>
            <option value="Graphic">Đồ họa</option>
            <option value="Other">Khác</option>
          </select>
          {errors.category && <span className="form-error">{errors.category.message}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">
            Tags
          </label>
          <input 
            {...register("tags")} 
            className="form-input"
            placeholder="design, ui, illustration (phân cách bằng dấu phẩy)"
          />
          <div className="char-counter">
            {descriptionValue.length}/500
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">
            Mô tả
          </label>
          <textarea 
            {...register("description")} 
            className={`form-textarea ${errors.description ? 'error' : ''}`}
            placeholder="Mô tả về hình ảnh của bạn..."
            rows={4}
          />
          {errors.description && <span className="form-error">{errors.description.message}</span>}
          <div className={`char-counter ${descriptionValue.length > 450 ? 'warning' : ''} ${descriptionValue.length > 500 ? 'error' : ''}`}>
            {descriptionValue.length}/500
          </div>
        </div>

        <div className="form-actions">
          <button 
            type="button" 
            className="btn-secondary"
            onClick={() => router.back()}
          >
            Hủy
          </button>
          <button 
            type="submit" 
            className={`btn-primary ${isSubmitting ? 'btn-loading' : ''}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? '' : 'Tạo Hình Ảnh'}
          </button>
        </div>
      </form>
    </div>
  );
}