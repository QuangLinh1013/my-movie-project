import React, { useState } from "react";

// Hằng số cho độ dài tóm tắt (giống như gợi ý trước)
const SYNOPSIS_TRUNCATE_LENGTH = 300;

// Component con tiện ích để hiển thị các hàng (Đạo diễn, Diễn viên...)
const InfoRow = ({ label, value }) => {
  if (!value || value.length === 0) return null;

  return (
    <p className="text-sm mb-1 text-gray-300">
      {/* Thêm style w-24 để căn chỉnh label cho đẹp */}
      <span className="font-semibold text-gray-100 w-24 inline-block">
        {label}:
      </span>
      <span className="text-gray-200">{value}</span>
    </p>
  );
};

export default function MovieInfo({ movie }) {
  const [isExpanded, setIsExpanded] = useState(false);  

  // --- Xử lý dữ liệu để giống ảnh ---
  
  // 1. Poster URL (Ưu tiên posterUrl, fallback về thumbnailUrl)
  const posterUrl = movie.posterUrl ?? movie.trailerUrl;

  // 2. Rating
  const ratingText = movie.rating ? `⭐ ${movie.rating}` : null;

  // 3. Genres (Xử lý cả 2 dạng string "A, B" hoặc mảng ["A", "B"])
  const genres = Array.isArray(movie.genres) ? movie.genres.join(", ") : movie.genre;
  
  // 4. Actors (Tương tự)
  const actors = Array.isArray(movie.actors) ? movie.actors.join(", ") : movie.actors;

  // 5. Synopsis (Logic "Đọc thêm")
  const synopsis = movie.synopsis || "Không có mô tả.";
  const needsTruncation = synopsis.length > SYNOPSIS_TRUNCATE_LENGTH;
  const displayedSynopsis =
    isExpanded || !needsTruncation
      ? synopsis
      : `${synopsis.substring(0, SYNOPSIS_TRUNCATE_LENGTH)}...`;

  // --- JSX Layout ---
  return (
    <div className="mt-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 ">
      
      {/* --- CỘT BÊN TRÁI: POSTER --- */}
      <div className="md:col-span-1 lg:col-span-1 ">
        <img
          src={posterUrl}
          alt={`Poster phim ${movie.title}`}
          className="w-70 h-80 shadow-lg"
        />
      </div>

      {/* --- CỘT BÊN PHẢI: THÔNG TIN --- */}
      <div className="md:col-span-2 lg:col-span-3 ">
        {/* Tiêu đề */}
        <h1 className="text-3xl font-bold">{movie.title}</h1>

        {/* Rating */}
        {ratingText && (
          <div className="mt-2 text-lg text-yellow-400 font-semibold">
            {ratingText}
            {movie.ratingCount && (
              <span className="text-sm text-gray-400 ml-2 font-normal">
                ({movie.ratingCount} đánh giá)
              </span>
            )}
          </div>
        )}
        {/* Các hàng thông tin (Giống trong ảnh) */}
        <div className="mt-4 flex flex-col gap-1.5">
          <InfoRow label="Thể loại" value={genres}/>
          <InfoRow label="Đạo diễn" value={movie.director} />
          <InfoRow label="Nghệ sĩ" value={actors} />
          <InfoRow label="Thời lượng" value={movie.duration} />
          <InfoRow label="Năm" value={movie.releaseYear} />
          <InfoRow label="Quốc gia" value={movie.country} />
        </div>

        {/* Tóm tắt (Synopsis) */}
        <div className="mt-4 pt-4 border-t border-neutral-700">
          <h2 className="text-xl font-semibold mb-2">Nội dung phim</h2>
          <p className="text-sm text-gray-300 whitespace-pre-wrap">
            {displayedSynopsis}
          </p>
          {needsTruncation && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-blue-400 hover:text-blue-300 font-semibold mt-2 text-sm"
            >
              {isExpanded ? "Thu gọn" : "Đọc thêm"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}