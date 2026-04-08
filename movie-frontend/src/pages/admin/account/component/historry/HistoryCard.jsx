import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, PlayCircle, Trash2, Play,  } from 'lucide-react';
import { useAuth } from '../../../../../components/admin/sigin/AuthContext';
import { deleteHistoryItem } from './historyService';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';




const HistoryCard = ({ movie,onDeleteSuccess }) => {
  const formatDate = (dateInput) => {
    if (!dateInput) return 'Vừa xong';

    // 1. Tạo đối tượng Date (Chấp nhận cả chuỗi hoặc đối tượng Date có sẵn)
    const date = new Date(dateInput);

    // 2. Kiểm tra nếu ngày bị lỗi
    if (isNaN(date.getTime())) return 'Đang cập nhật';

    // 3. THỦ THUẬT: Cộng trực tiếp 7 tiếng vào giờ hiện tại
    // Lý do: Trình duyệt đang hiểu nhầm giờ UTC (15h) là giờ VN (15h)
    // Ta cộng thêm 7h để thành 22h (Đúng giờ tối VN)
    date.setHours(date.getHours() + 7);

    // 4. Format ra ngày tháng năm
    return date.toLocaleString('vi-VN', {
        hour: '2-digit', 
        minute: '2-digit', 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric' 
    });
  };
  const navigate = useNavigate();
  const { user } = useAuth();
  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) return;

   Swal.fire({
        title: 'Bạn chắc chứ?',
        text: "Hành động này không thể hoàn tác!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Vâng, xóa đi!'
    }).then(async (result) => {
        
   

if (!result.isConfirmed) return;
    // 1. Hiện thông báo đang xóa...
    const toastId = toast.loading("Đang xóa...");

    try {
        const movieId = movie.movie_id || movie.id;
        const res = await deleteHistoryItem(user.id, movieId);

        if (res && res.success) {
            // 2. Xóa thành công -> Chuyển thành icon Success
            toast.success("Đã xóa thành công!", { id: toastId });

            if (onDeleteSuccess) onDeleteSuccess(movieId);
        } else {
            // 3. Xóa thất bại -> Chuyển thành icon Error
            toast.error("Lỗi xóa phim!", { id: toastId });
        }
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
        toast.error("Lỗi kết nối!", { id: toastId });
    }
     });
  };
 const handleWatchAgain = (e) => {
    e && e.preventDefault();
    const slug = encodeURIComponent(movie.title || 'movie');
    navigate(`/movie/${slug}`, { state: { movie  } });
  };
  return (
    <div
      onClick={handleWatchAgain}
      className="group relative bg-[#1a1a1a] rounded-lg overflow-hidden border border-gray-800 hover:border-red-600 transition-all duration-300 cursor-pointer"
    >
      {/* --- POSTER --- */}
      <div className="aspect-[3/3] w-full overflow-hidden relative bg-gray-800">
        {movie?.posterUrl ? (
          <img
            src={movie.posterUrl}
            alt={movie?.title || 'movie'}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          // fallback khi không có poster
          <div className="w-full h-full flex items-center justify-center text-gray-500 text-xs">
            No Image
          </div>
        )}
        <button 
            onClick={handleDelete}
            className="absolute top-2 right-2 z-20 p-2 bg-black/60 rounded-full hover:bg-red-600 text-white transition-colors opacity-0 group-hover:opacity-100"
            title="Xóa khỏi lịch sử"
        >
            <Trash2 size={16} />
        </button>

        {/* --- OVERLAY PLAY --- */}
       <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-[1px]">
          {/* Container nút tròn màu đỏ */}
          <div className="transform scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1.0)]">
            <div className="bg-red-600 rounded-full p-3 shadow-lg hover:bg-red-700 transition-colors">
              {/* Icon Play tam giác trắng bên trong */}
              <Play size={24} className="text-white fill-white ml-0.5" /> {/* ml-0.5 để căn giữa thị giác */}
            </div>
          </div>
          <span className="sr-only">Xem lại</span>
        </div>
      </div>

      {/* --- INFO --- */}
      <div className="p-3">
        <h3 className="font-bold text-sm text-white truncate group-hover:text-white transition-colors">
          {movie?.title || 'Không có tiêu đề'}
        </h3>

        <div className="flex items-center gap-2 mt-2 text-[11px] text-gray-400">
          <Calendar size={12} className="text-white" />
         <span className="text-[10px] text-gray-400">
             {formatDate(movie?.watched_at)}
        </span>
        </div>

        {/* BUTTON */}
        <button
          onClick={handleWatchAgain}
          className="w-full mt-3 group/btn
            bg-black text-white 
            hover:bg-red-600 
            border border-white/10 hover:border-transparent
            text-xs font-bold py-1.5 rounded 
            flex items-center justify-center gap-2 /* Căn giữa icon và chữ */
            transition-all duration-300"
        >
          <Play size={12} className="fill-white group-hover/btn:scale-110 transition-transform" />
          XEM LẠI
        </button>
      </div>
    </div>
  );
};
export default HistoryCard;
