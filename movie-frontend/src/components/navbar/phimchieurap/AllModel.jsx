import React, { useState, useRef, useEffect } from "react";
import { X, Play, Star, Clock, Calendar, Check, Plus } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import LoginRequireDialog from '../../admin/sigin/LoginRequireDialog.jsx';
import { useAuth } from '../../admin/sigin/AuthContext.jsx'; 
import axios from 'axios';
import toast from 'react-hot-toast';
import { toggleSaveMovie, checkIsSaved } from '../../../pages/admin/account/component/watch-layter/watchLaterService.js';

// --- Component 1: RatingStars ---
function RatingStars({ rating }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(<Star key={i} className="w-3 h-3 fill-yellow-400 stroke-yellow-400" />);
    } else if (i - rating < 1) {
      stars.push(
        <div key={i} className="w-3 h-3 relative">
          <Star className="absolute w-3 h-3 stroke-yellow-400/50" />
          <div className="absolute overflow-hidden top-0 left-0 w-1.5 h-3">
            <Star className="w-3 h-3 fill-yellow-400 stroke-yellow-400" />
          </div>
        </div>
      );
    } else {
      stars.push(<Star key={i} className="w-3 h-3 stroke-yellow-400/30" />);
    }
  }
  return <div className="flex items-center gap-0.5">{stars}</div>;
}

// --- Component 2: MovieCardItem ---
function MovieCardItem({ movie, onHoverChange, isParentHovering }) {
  const [isHovered, setIsHovered] = useState(false);
  // 1. Sửa lỗi thiếu tên biến state
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const hoverTimerRef = useRef(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleMouseEnter = () => {
    // Nếu đang hiện dialog login thì không hover effect
    if (showLoginDialog) return; 
    
    clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setIsHovered(true);
      if (onHoverChange) onHoverChange(true);
    }, 400);
  };

  const handleMouseLeave = () => {
    if (showLoginDialog) return;

    clearTimeout(hoverTimerRef.current);
    setIsHovered(false);
    if (onHoverChange) onHoverChange(false);
  };

  const handleDetailClick = (e) => {
    // Click vào card thì vào trang chi tiết (không cần login)
    e && e.preventDefault();
    const slug = encodeURIComponent(movie.title || 'movie');
    navigate(`/movie/${slug}`, { state: { movie } });
  }

  const navigateToMovie = () => {
    const slug = encodeURIComponent(movie.title || 'movie');
    navigate(`/movie/${slug}`, { state: { movie } });
  };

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
  // Kiểm tra xem phim này đã được lưu chưa khi Component hiện ra
  useEffect(() => {
    const checkStatus = async () => {
      if (user && (movie.id || movie.movie_id)) {
        const saved = await checkIsSaved(user.id, movie.id || movie.movie_id);
        setIsSaved(saved);
      }
    };
    checkStatus();
  }, [user, movie]);
  const handleToggle = async (e) => {
        e.preventDefault(); e.stopPropagation();
        
        if (!user) {
            toast.error("Bạn cần đăng nhập để lưu phim!");
            return;
        }
        if (loading) return;

        setLoading(true);
        // Optimistic UI: Đổi màu ngay lập tức cho mượt
        const prevState = isSaved;
        setIsSaved(!isSaved);
        const targetId = movie.id || movie.movie_id;
        const res = await toggleSaveMovie(user.id, targetId);

        if (res && res.success) {
            toast.success(res.status === 'added' ? "Đã thêm vào danh sách!" : "Đã bỏ khỏi danh sách!");
            // Cập nhật lại theo server xác nhận
            setIsSaved(res.status === 'added');
        } else {
            // Nếu lỗi thì quay xe
            setIsSaved(prevState);
            toast.error("Lỗi kết nối!");
        }
        setLoading(false);
    };
  return (
    <>
      {/* 2. Đặt Dialog ở đây (bên ngoài div chính) để code sạch đẹp */}
      <LoginRequireDialog 
        isOpen={showLoginDialog} 
        onClick={handleDetailClick}
        onClose={() => {
            setShowLoginDialog(false);
            setIsHovered(false); // Tắt hover khi đóng dialog
        }} 
        onConfirm={handleConfirmLogin}
      />

      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
       
        className={`group relative cursor-pointer rounded-xl bg-[#1a1a1a] overflow-hidden
                    transition-all duration-500 ease-out border border-white/5
                    ${isHovered 
                      ? 'scale-110 z-50 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] ring-2 ring-white/20' 
                      : 'scale-100 hover:brightness-110'} 
                    ${isParentHovering && !isHovered ? 'brightness-50 blur-[1px]' : ''} 
                   `}
      >
        {/* Container Ảnh/Video */}
        <div className="relative aspect-video w-full overflow-hidden">
          <img
            src={movie.trailerUrl || "https://via.placeholder.com/300x169"}
            alt={movie.title}
            className={`w-full h-full object-cover transition-opacity duration-500 
                        ${isHovered ? 'opacity-0' : 'opacity-100'}`}
          />

          {isHovered && (
            <div className="absolute inset-0 bg-black animate-fade-in">
               {movie.trailer_link ? (
                 <video 
                 src={movie.trailer_link} 
                 autoPlay muted loop playsInline
                 className="w-full h-full object-cover" 
                 />
               ) : (
                  <img src={movie.trailerUrl} className="w-full h-full object-cover scale-105" alt="cover" />
               )}
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            </div>
          )}

           <div className="absolute top-2 left-2 bg-red-600 text-[10px] text-white font-bold px-2 py-0.5 rounded shadow-sm z-10 tracking-wide">
             VIP
           </div>
          
          {movie.duration && (
             <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-sm text-white text-[10px] flex items-center gap-1 z-10">
               <Clock size={10} /> {movie.duration}
             </div>
          )}
        </div>

        {/* Phần thông tin */}
        <div className={`absolute bottom-0 left-0 right-0 p-3 transition-all duration-300
                        ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-0'}`}>
          
          <h3 className={`text-white font-bold text-sm truncate drop-shadow-md mb-1 transition-all
                          ${isHovered ? 'text-yellow-400' : ''}`}>
            {movie.title}
          </h3>

          <div className="flex items-center justify-between text-[11px] text-gray-300">
             <div className="flex items-center gap-2">
                <span className="text-green-400 font-medium">98% Match</span>
                <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                <span>{movie.episodes || 'Full'}</span>
             </div>
             {movie.rating && <RatingStars rating={movie.rating} />}
          </div>

          <div className={`mt-3 flex items-center gap-2 overflow-hidden transition-all duration-300 
                          ${isHovered ? 'max-h-10 opacity-100' : 'max-h-0 opacity-0'}`}>
               <a
                  onClick={(e) => handleProtectedAction(e, movie)}
                  className="w-full flex items-center justify-center gap-2 bg-white text-black py-1.5 rounded font-bold text-xs hover:bg-red-600 hover:text-white transition-colors duration-200 shadow-md"
               >
                  <Play className="w-3 h-3 fill-current" />
                  XEM NGAY
               </a>
               <button 
                  onClick={handleToggle} 
                  className={`px-2 py-1.5 border rounded transition-all duration-300 group/btn
                    ${isSaved 
                      ? "bg-red-600 border-red-600 text-white hover:bg-red-700" // ✅ Đã lưu: Nền xanh lá
                      : "border-gray-400 hover:border-white text-white bg-transparent" // ⬜ Chưa lưu: Viền trắng mờ
                    }`}
                  title={isSaved ? "Bỏ lưu" : "Lưu phim"} // Hiện chữ khi di chuột
                >
                  <div className="w-3 h-3 flex items-center justify-center">
                    {isSaved ? (
                      // Icon Tích (Đã lưu)
                      <Check size={14} strokeWidth={4} className="animate-scale-in" />
                    ) : (
                      // Icon Cộng (Chưa lưu)
                      <Plus size={14} strokeWidth={4} />
                    )}
                  </div>
                </button>
          </div>
        </div>
        
        {!isHovered && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />
        )}
      </div>
    </>
  );
}

// --- Component 3: AllMoviesModal (Container) ---
export default function AllMoviesModal({ movies, isOpen, onClose, }) {
  const [hoveredCardIndex, setHoveredCardIndex] = useState(null);

  useEffect(() => {
    if (!isOpen) setHoveredCardIndex(null);
  }, [isOpen]);
  
  return (
    <div className={`fixed inset-0 z-[9999] flex items-center justify-center 
                    transition-all duration-500 ease-in-out
                    ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
      
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose} 
      />

      <div className={`relative w-full max-w-7xl h-[90vh] bg-[#141414] rounded-2xl shadow-2xl overflow-hidden
                      border border-white/10 flex flex-col
                      transition-all duration-500 transform
                      ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-10'}`}>
        
        <div className="flex-none px-8 py-6 border-b border-white/5 bg-[#141414]/95 backdrop-blur z-20 flex items-center justify-between">
           <div>
              <h2 className="text-2xl md:text-3xl font-bold whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                Kho Phim Đặc Sắc
              </h2>
              <p className="text-gray-400 text-xs whitespace-nowrap mt-1">Tuyển tập những bộ phim hot nhất dành cho bạn</p>
           </div>
           
           <button
            onClick={onClose}
            className="group p-2 rounded-full bg-white/5 hover:bg-white/10 transition-all border border-transparent hover:border-white/20"
          >
            <X className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
          <style>{`
            .custom-scrollbar::-webkit-scrollbar { width: 8px; }
            .custom-scrollbar::-webkit-scrollbar-track { background: #0f0f0f; }
            .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #333; border-radius: 4px; }
            .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #555; }
          `}</style>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-y-8 gap-x-4 pb-10">
            {movies.map((movie, index) => (
               <div key={index} className="relative">
                  <MovieCardItem 
                    movie={movie}
                    isParentHovering={hoveredCardIndex !== null && hoveredCardIndex !== index} 
                    onHoverChange={(isHovering) => {
                      setHoveredCardIndex(isHovering ? index : null);
                    }}
                  />
               </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}