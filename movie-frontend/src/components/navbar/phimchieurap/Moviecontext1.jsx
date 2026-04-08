import React, { createContext, useState, useContext, useEffect } from 'react';

// Tạo Context
const MovieContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useMovies1 = () => useContext(MovieContext);

export const MovieProvider1 = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cấu hình đường dẫn Server (Backend)
  const API_DOMAIN = 'http://localhost:8080';
  const API_URL = `${API_DOMAIN}/movies1/all`;

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      
      if (!res.ok) {
        throw new Error(`Lỗi kết nối: ${res.status}`);
      }

      const data = await res.json();
      
      // Kiểm tra dữ liệu trả về
      const rawMovies = Array.isArray(data) ? data : (data.data || []);

      // --- MAP DỮ LIỆU (QUAN TRỌNG) ---
      const mappedMovies = rawMovies.map(movie => {
        // --- LOGIC XỬ LÝ ẢNH MỚI ---
        let finalPosterUrl = 'https://via.placeholder.com/180x270?text=No+Image';
        
        if (movie.poster_path) {
          // Nếu link bắt đầu bằng 'http' (Cloudinary) -> Dùng nguyên
          if (movie.poster_path.startsWith('http')) {
            finalPosterUrl = movie.poster_path;
          } else {
            // Nếu không (Link local cũ) -> Nối localhost vào
            finalPosterUrl = `${API_DOMAIN}${movie.poster_path}`;
          }
        }

        return {
          ...movie, 

          // 1. Gán link ảnh đã xử lý ở trên
          trailerUrl: finalPosterUrl,

          // 2. Xử lý VIDEO (Map cho cả 2 trường hợp để chắc chắn chạy)
          
          // Dùng cho Hover Card (Preview)
          trailer_link: movie.m3u8_url || '', 

          // --- QUAN TRỌNG: THÊM DÒNG NÀY ---
          // Dùng cho Trang Xem Phim (Player chính thường tìm biến này)
          videoMovie: movie.m3u8_url || '', 

          // 3. Xử lý các trường phụ
          rating: movie.rating !== null ? movie.rating : 0,
          duration: movie.duration || "Đang cập nhật",
          genre: movie.genre || "Khác"
        };
      });

      setMovies(mappedMovies);
      console.log("✅ Đã lấy danh sách phim (Có link video):", mappedMovies);

    } catch (err) {
      console.error("❌ Lỗi tải danh sách phim:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <MovieContext.Provider value={{ movies, loading, fetchMovies }}>
      {children}
    </MovieContext.Provider>
  );
};