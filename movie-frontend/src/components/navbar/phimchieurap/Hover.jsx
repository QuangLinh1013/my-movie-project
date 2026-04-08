import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Star, Clock, Users, Plus   } from 'lucide-react'; // Đã bỏ icon Info
import { useAuth } from '../../admin/sigin/AuthContext.jsx'; 
import LoginRequireDialog from '../../admin/sigin/LoginRequireDialog.jsx';
import axios from 'axios';
// --- Component hiển thị sao (Giữ nguyên) ---
function RatingStars({ rating }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(<Star key={i} className="w-3 h-3 fill-yellow-400 stroke-yellow-400" />);
    } else if (i - rating < 1) {
      stars.push(
        <div key={i} className="w-3 h-3 relative">
          <Star className="absolute w-3 h-3 stroke-yellow-400" />
          <div className="absolute overflow-hidden top-0 left-0 w-1.5 h-3">
            <Star className="w-3 h-3 fill-yellow-400 stroke-yellow-400" />
          </div>
        </div>
      );
    } else {
      stars.push(<Star key={i} className="w-3 h-3 stroke-yellow-400" />);
    }
  }
  return <div className="flex items-center gap-0.5">{stars}</div>;
}

// --- Component Chính ---
function HoverCard({ movie, onHoverChange }) {
  const [isHovered, setIsHovered] = useState(false);
  const hoverTimerRef = useRef(null);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleMouseEnter = () => {
    clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setIsHovered(true);
      if (onHoverChange) onHoverChange(true);
    }, 400);
  };

  const handleMouseLeave = () => {
    clearTimeout(hoverTimerRef.current);
    setIsHovered(false);
    if (onHoverChange) onHoverChange(false);
  };

  const navigateToMovie = () => {
    const slug = encodeURIComponent(movie.title || 'movie');
    navigate(`/movie/${slug}`, { state: { movie } });
  };

  // Logic bảo vệ
 const handleProtectedAction = async (e, movie) => {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }

    if (!user) {
        setShowLoginDialog(true);
    } else {
        // 1. Thực hiện lưu lịch sử trước
        try {
            await axios.post("http://localhost:8080/history/history", {
                userId: user.id,
                movieId: movie.id
            });
            console.log("Lưu lịch sử thành công");
        } catch (error) {
            console.error("Lỗi lưu lịch sử:", error);
        }

        // 2. Sau đó mới chuyển hướng xem phim
        navigateToMovie(movie.id); 
    }
};

  const handleConfirmLogin = () => {
      setShowLoginDialog(false); 
      navigate("/login"); 
  };
  return (
    <>
      <LoginRequireDialog 
        isOpen={showLoginDialog} 
        onClose={() => setShowLoginDialog(false)} 
        onConfirm={handleConfirmLogin}
      />

    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={(e) => handleProtectedAction(e, movie)}
      className={`relative w-[180px] h-[270px] bg-neutral-900 cursor-pointer 
                  transition-transform duration-300 ease-in-out rounded-lg 
                  overflow-hidden transform shadow-lg
                  ${isHovered ? 'scale-110 z-[999] shadow-2xl ring-2 ring-neutral-700' : 'scale-100'}`}
    >
      {/* ẢNH BÌA GỐC */}
      <img
        src={movie.trailerUrl} 
        alt={movie.title}
        className={`w-full h-full object-cover transition-opacity duration-300 
                    ${isHovered ? 'opacity-0' : 'opacity-100'}`}
      />

      {/* OVERLAY KHI HOVER */}
      {isHovered && (
        <div className="absolute inset-0 z-50 rounded-lg overflow-hidden bg-[#141414]">
          
          {/* 1. Phần Video/Ảnh nền mờ phía trên */}
          <div className="relative w-full h-[65%]">
             {movie.trailer_link ? (
                <video 
                    src={movie.trailer_link} 
                    autoPlay muted loop 
                    className="w-full h-full object-cover" 
                />
             ) : (
                <img src={movie.trailerUrl} className="w-full h-full object-cover" alt="" />
             )}
             {/* Gradient đen mờ dần xuống dưới để nối với phần info */}
             <div className="absolute bottom-0 w-full h-12 bg-gradient-to-t from-[#141414] to-transparent"></div>
          </div>
          
          {/* 2. Phần Thông Tin Chi Tiết (Nửa dưới) */}
          <div className="absolute bottom-0 w-full p-3 flex flex-col justify-end h-[45%]">
            
            {/* Tiêu đề */}
            <h3 className="text-white font-bold text-sm -mt-4 line-clamp-1" title={movie.title}>
                {movie.title}
            </h3>
            
            {/* Hàng 1: Đánh giá & Users */}
            <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  {movie.rating !== undefined && movie.rating !== null && (
                    <>
                      <RatingStars rating={movie.rating} />
                      <span className="text-[12px] font-semibold text-yellow-300">{parseFloat(movie.rating).toFixed(1)}</span>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-1 text-[10px] text-white font-medium">
                    <Users className="w-3 h-3" />
                    <span>({movie.vote_count || 128})</span>
                </div>
            </div>

            {/* Hàng 2: Thời lượng & Thể loại */}
            <div className="flex items-center gap-2 text-[10px] text-white mb-3 font-medium">
                {movie.duration && (
                    <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-red-500" /> {/* Clock màu đỏ cho nổi */}
                        <span>{movie.duration}</span>
                    </div>
                )}
                <span className="text-white">•</span>
                <span className="text-white truncate max-w-[80px]">
                    {movie.genre || "Phim Mới"}
                </span>
            </div>
            {/* Nút Xem Ngay (Full Width) */}
            <a
                onClick={(e) => handleProtectedAction(e, movie)}
                className="w-full flex items-center justify-center gap-2 bg-white text-black py-1.5 rounded font-bold text-xs hover:bg-red-600 hover:text-white transition-colors duration-200 shadow-md"
            >
                <Play className="w-3 h-3 fill-current" />
                XEM NGAY
            </a>
          </div>
        </div>
      )}

      {/* Badge VIP */}
      <div className="absolute top-2 left-2 bg-red-600 text-[10px] text-white font-bold px-2 py-0.5 rounded shadow-sm z-10 tracking-wide">
        VIP
      </div>
    </div>
    </>
  );
}

export default HoverCard;