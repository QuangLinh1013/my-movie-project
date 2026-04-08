import React, { createContext, useState, useContext, useEffect } from 'react';
import { toast } from '@/components/ui/toast'

const MovieContext = createContext();
// eslint-disable-next-line react-refresh/only-export-components
export const useMovies = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  
  // URL API của bạn (Lưu ý: API route bạn đang đặt là gì? Ví dụ: /api/movies)
  const API_URL = 'http://localhost:8080/movies'; 

  // 1. GET: Lấy danh sách phim và đổi tên biến cho khớp React
  const fetchMovies = async () => {
    try {
      const res = await fetch(API_URL);
      const responseJSON = await res.json();
      
      // 1. Dữ liệu thực nằm trong responseJSON.data (theo log bạn gửi)
      const backendData = responseJSON.data || [];

      // 2. Map dữ liệu cho khớp với React HoverCard
      const mappedMovies = backendData.map(movie => ({
        id: movie.id,
        title: movie.title,
        
        // --- QUAN TRỌNG NHẤT: ĐỔI TÊN BIẾN Ở ĐÂY ---
        // React cần "trailerUrl" (làm ảnh), Backend trả về "poster_url"
        trailerUrl: movie.poster_url || '', 
        
        // React cần "videoMovie", Backend trả về "video_url"
        videoMovie: movie.video_url || '', 
        trailer_link: movie.trailer_url || '',
        duration: movie.duration,
        rating: movie.rating,
        genre: movie.genre,
        episodes: movie.episodes || 1, // Nếu DB không có cột episodes thì mặc định là 1
        is_vip: true // Giả sử mặc định hiện chữ VIP
      }));

      setMovies(mappedMovies);
    } catch (err) {
      console.error("Lỗi tải phim:", err);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  // 2. POST: Thêm phim (Dùng FormData để tương thích với uploadCloud middleware)
 const addMovie = async (movieData, posterFile, videoFile,trailerFile) => {
    try {
      // 1. Dùng FormData để gửi file
      const formData = new FormData();

      // 2. Append dữ liệu Text
      formData.append('title', movieData.title);
      formData.append('duration', movieData.duration);
      formData.append('rating', movieData.rating);
      formData.append('genre', movieData.genre);
      formData.append('episodes', movieData.episodes);
     if (trailerFile) {
        formData.append('trailer', trailerFile); 
      }
      // 3. Append FILE (Quan trọng: tên 'poster' và 'video' phải khớp Route backend)
      if (posterFile) {
        formData.append('poster', posterFile);
      }
      if (videoFile) {
        formData.append('video', videoFile);
      }

      // 4. Gửi Request
      // Lưu ý: Không cần set Content-Type, trình duyệt tự làm
      const res = await fetch(API_URL, {
        method: 'POST',
        body: formData, 
      });

      if (res.ok) {
        await fetchMovies(); // Tải lại danh sách để hiện phim vừa thêm
        return true;
      } else {
        const err = await res.json();
        alert("Lỗi server: " + (err.error || err.message));
        return false;
      }

    } catch (error) {
      console.error("Lỗi upload:", error);
      alert("Không thể kết nối server!");
      return false;
    }
  };

  // 3. DELETE: Xóa phim
  const deleteMovie = async (id) => {
    // Hỏi xác nhận trước khi xóa cho an toàn
    if (!window.confirm("Bạn có chắc chắn muốn xóa phim này không?")) return;

    try {
        // Gọi API DELETE: http://localhost:8080/movies/13
        const res = await fetch(`${API_URL}/${id}`, { 
            method: 'DELETE' 
        });

        if (res.ok) {
            // Nếu xóa thành công trên server, xóa luôn trên giao diện React
            setMovies(prevMovies => prevMovies.filter(movie => movie.id !== id));
            toast("Đã xóa thành công!");
        } else {
            alert("Lỗi khi xóa phim!");
        }
    } catch (error) {
        console.error("Lỗi xóa phim:", error);
    }
};

  return (
    <MovieContext.Provider value={{ movies, addMovie, deleteMovie }}>
      {children}
    </MovieContext.Provider>
  );
};