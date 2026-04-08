import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Trash2, Clock, Calendar } from 'lucide-react';
import { useAuth } from '../../../../../components/admin/sigin/AuthContext';
import { toggleSaveMovie } from './watchLaterService';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';

// ẢNH DỰ PHÒNG
const NO_IMAGE_BASE64 = "data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450' viewBox='0 0 300 450'%3e%3crect fill='%23222' width='300' height='450'/%3e%3ctext fill='%23666' font-family='sans-serif' font-size='24' font-weight='bold' x='50%25' y='50%25' text-anchor='middle' dy='10'%3eNO IMAGE%3c/text%3e%3c/svg%3e";

const WatchLaterCard = ({ movie, onDeleteSuccess }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isDeleted, setIsDeleted] = useState(false);

  // --- HÀM XỬ LÝ ẢNH ---
  const getPosterSrc = () => {
    const path = movie.posterUrl || movie.poster_path;
    if (!path) return NO_IMAGE_BASE64;
    if (path.startsWith('http')) return path;
    return `http://localhost:8080${path.startsWith('/') ? '' : '/'}${path}`;
  };

  // --- HÀM TẠO SLUG ---
  const createSlug = (str) => {
    if (!str) return 'movie-unknown';
    return str.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[đĐ]/g, 'd')
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  };

  // --- HÀM FORMAT NGÀY GIỜ (ĐÃ KHÔI PHỤC) ---
  const formatDate = (dateInput) => {
    if (!dateInput) return 'Đang cập nhật';
    
    try {
        const date = new Date(dateInput);
        if (isNaN(date.getTime())) return 'Đang cập nhật';

        // Cách hiển thị: 14:30 09/01/2026
        return date.toLocaleString('vi-VN', {
            hour: '2-digit', 
            minute: '2-digit', 
            day: '2-digit', 
            month: '2-digit', 
            year: 'numeric',
            hour12: false // Dùng định dạng 24h
        });
    } catch { 
        return 'Đang cập nhật'; 
    }
  };

  // --- XỬ LÝ XÓA ---
  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
        toast.error("Vui lòng đăng nhập!");
        return;
    }

    // 1. Hiển thị popup và CHỜ người dùng chọn
    const result = await Swal.fire({
        title: 'Bạn chắc chứ?',
        text: "Hành động này không thể hoàn tác!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Vâng, xóa đi!',
        cancelButtonText: 'Hủy'
    });

    // 2. QUAN TRỌNG: Kiểm tra nếu KHÔNG bấm nút xác nhận thì dừng lại
    if (!result.isConfirmed) return;

    // 3. Nếu đã xác nhận thì mới chạy code xóa
    const toastId = toast.loading("Đang xóa...");

    try {
        const movieId = movie.movie_id || movie.id;
        const res = await toggleSaveMovie(user.id, movieId);

        if (res && res.success) {
            toast.success("Đã xóa thành công!", { id: toastId });
            setIsDeleted(true);
            if (onDeleteSuccess) onDeleteSuccess(movieId);
        } else {
            toast.error("Lỗi xóa phim!", { id: toastId });
        }
    } catch (err) {
        console.error(err); // Nên log lỗi ra console để debug
        toast.error("Lỗi kết nối!", { id: toastId });
    }
};

  const handleWatchAgain = (e) => {
    e && e.preventDefault();
    const slug = movie.slug || createSlug(movie.title) || movie.movie_id;
    navigate(`/movie/${slug}`, { state: { movie } });
  };

  if (isDeleted) return null;

  return (
    <div
      onClick={handleWatchAgain}
      className="group relative bg-[#181818] rounded-xl overflow-hidden shadow-sm hover:shadow-red-900/20 transition-all duration-300 cursor-pointer border border-white/5 hover:border-red-600"
    >
      {/* --- POSTER (2:3) --- */}
      <div className="aspect-[3/3] w-full relative overflow-hidden">
          <img
            src={getPosterSrc()}
            alt={movie?.title || 'movie'}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={(e) => { e.target.onerror = null; e.target.src = NO_IMAGE_BASE64; }}
          />

        {/* Nút Xóa */}
        <button 
            onClick={handleDelete}
            className="absolute top-2 right-2 z-20 p-2 rounded-full 
                       bg-black/40 backdrop-blur-md text-white/70 
                       hover:text-white hover:bg-red-600 
                       opacity-0 group-hover:opacity-100 transition-all duration-300"
            title="Xóa"
        >
            <Trash2 size={16} />
        </button>

        {/* Overlay Play */}
       <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
            <div className="transform scale-50 opacity-0 group-hover:scale-60 group-hover:opacity-100 transition-all duration-300">
                <div className="bg-red-600 rounded-full p-4 shadow-xl">
                    <Play size={28} className="fill-white ml-1 text-white" />
                </div>
            </div>
        </div>
      </div>

      {/* --- THÔNG TIN --- */}
      <div className="p-3 bg-[#181818]">
        <h3 className="font-bold text-sm text-gray-100 truncate group-hover:text-white transition-colors">
          {movie?.title || 'Chưa có tên'}
        </h3>

        {/* HIỆN NGÀY GIỜ CỤ THỂ */}
        <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-gray-300 mb-3">
          <Calendar size={12} className="text-white" />
          {/* Ưu tiên ngày added_at (ngày thêm), nếu không có thì lấy ngày watched_at */}
          <span>{formatDate(movie.added_at || movie.watched_at)}</span>
        </div>

        {/* Nút Xem Ngay */}
        <button
          onClick={handleWatchAgain}
           className="w-full mt-3 group/btn
            bg-black text-white 
            hover:bg-red-600 whitespace-nowrap
            border border-white/10 hover:border-transparent
            text-xs font-bold py-1.5 rounded 
            flex items-center justify-center gap-2 /* Căn giữa icon và chữ */
            transition-all duration-300"
        >
          <Play size={12} className="fill-white" />
          XEM NGAY
        </button>
      </div>
    </div>
  );
};

export default WatchLaterCard;