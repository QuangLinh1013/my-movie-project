/* eslint-disable no-undef */
import React, { useState, useRef } from "react";
import { X, Play, Info, Star } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import LoginRequireDialog from '../admin/sigin/LoginRequireDialog.jsx';
import { useAuth } from '../admin/sigin/AuthContext.jsx';
// --- Component 1: RatingStars (Để ở chung file) ---
function RatingStars({ rating }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      // đầy
      stars.push(<Star key={i} className="w-3 h-3 fill-yellow-400 stroke-yellow-400" />);
    } else if (i - rating < 1) {
      // nửa sao
      stars.push(
        <div key={i} className="w-3 h-3 relative">
          <Star className="absolute w-3 h-3 stroke-yellow-400" /> {/* rỗng */}
          <div className="absolute overflow-hidden top-0 left-0 w-1.5 h-3">
            <Star className="w-3 h-3 fill-yellow-400 stroke-yellow-400" /> {/* đầy */}
          </div>
        </div>
      );
    } else {
      // rỗng
      stars.push(<Star key={i} className="w-3 h-3 stroke-yellow-400" />);
    }
  }
  return <div className="flex items-center gap-0.5">{stars}</div>;
}

// --- Component 2: MovieCardItem (Logic HoverCard nằm đây) ---
function MovieCardItem({ movie, onHoverChange, isParentHovering }) {
  const [isHovered, setIsHovered] = useState(false);
  const hoverTimerRef = useRef(null);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const { user } = useAuth();
  const handleMouseEnter = () => {
    clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setIsHovered(true);
      if (onHoverChange) onHoverChange(true);
    }, 400); // delay nhẹ
  };

  const handleMouseLeave = () => {
    clearTimeout(hoverTimerRef.current);
    setIsHovered(false);
    if (onHoverChange) onHoverChange(false);
  };
  const navigate = useNavigate();

  // const handleDetailClick = (e) => {
  //   e && e.preventDefault();
  //   // Use title as slug when no id is available
  //   const slug = encodeURIComponent(movie.title || 'movie')
  //   navigate(`/movie/${slug}`, { state: { movie } })
  // }
  const navigateToMovie = () => {
    const slug = encodeURIComponent(movie.title || 'movie');
    navigate(`/movie/${slug}`, { state: { movie } });
  };
const handleProtectedAction = (e) => {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }
    if (!user) {
      setShowLoginDialog(true);
    } else {
      navigateToMovie();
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
       onClick={handleProtectedAction}
      className={`relative cursor-pointer rounded-lg
                  transition-transform duration-300 ease-in-out
                  ${isHovered ? 'scale-110' : 'scale-100'} 
                  ${isParentHovering ? 'z-50' : 'z-auto'} 
                 `}
    >
      {/* 1. Ảnh poster (giữ nguyên h-40) */}
      <img
        src={movie.trailerUrl}
        alt={movie.title}
        className={`w-full h-40 object-cover transition-opacity duration-300 rounded-lg 
                    ${isHovered ? 'opacity-0' : 'opacity-100'}`}
      />

      {/* 2. Video (che lên trên) */}
      {isHovered && (
        <div className="absolute inset-0 z-10 rounded-lg overflow-hidden h-40">
          {movie.trailer_link ? (
              <video 
              src={movie.trailer_link} 
              autoPlay 
              muted 
              loop 
              className="w-full h-full object-cover" 
              />
          ) : (
              /* Nếu không có trailer thì hiện ảnh bìa */
              <img src={movie.trailerUrl} className="w-full h-full object-cover" />
          )}
          <div className="absolute bottom-0 w-full whitespace-nowrap p-3 bg-gradient-to-t from-black/90 to-transparent">
            <h3 className="text-white font-semibold text-sm truncate">{movie.title}</h3>
            
            {/* --- ĐÂY LÀ PHẦN ĐÃ SỬA --- */}
            <div className="flex items-center justify-between mt-2 text-[10px] text-white font-semibold">
              
              {/* Bên trái: Ngôi sao và thời lượng */}
              <div className="flex items-center gap-2">
                {movie.duration && <span>{movie.duration}</span>}
                {movie.rating && <RatingStars rating={movie.rating} />}
                {movie.episodes && <span>{movie.episodes} tập</span>}
              </div>

              {/* Bên phải: Nút "Xem ngay" */}
              <a 
                 onClick={handleProtectedAction}
                className="inline-flex items-center justify-center px-1.5 py-0.5 border border-white text-white font-semibold text-[12px] space-x-1 hover:border-red-500 hover:text-red-500 whitespace-nowrap rounded"
              >
                <Play className="w-2 h-2 fill-current" />
                <span>Xem ngay</span>
              </a>
             
            </div>
            {/* --- HẾT PHẦN SỬA --- */}

          </div>
        </div>
      )}

      {/* 3. Nhãn VIP (chỉ hiện khi chưa hover) */}
     <div className="absolute top-2 left-2 bg-red-600 text-[10px] text-white font-bold px-2 py-0.5 rounded shadow-sm z-10 tracking-wide">
        VIP
      </div>
    </div>
    </>
  );
}


// --- Component 3: AllMoviesModal (Component chính) ---
export default function AllMoviesModal({ movies, isOpen, onClose }) {
  const [hoveredCardIndex, setHoveredCardIndex] = useState(null);

  const handleClose = () => {
    setHoveredCardIndex(null);
    onClose();
  };

  return (
    // 1. DIV NỀN ĐEN (Backdrop)
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/70 
      transition-opacity duration-1000 ease-out 
      ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
    `}>
      
      {/* 2. DIV NỘI DUNG (Modal Content) */}
      <div className={`
        bg-neutral-900 w-[90%] max-w-6xl p-6 rounded-lg max-h-[90vh] relative hide-scrollbar
        transition-all duration-2000 ease-[cubic-bezier(0.34,1.56,0.64,1)]
        ${hoveredCardIndex !== null ? 'overflow-auto' : 'overflow-auto'}
        ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-80'}
      `}>

         <style>
          {`
            .hide-scrollbar::-webkit-scrollbar { display: none; }
            .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          `}
        </style>
        
        <button
          onClick={handleClose} 
          className="absolute top-4 right-4 text-white hover:text-red-500 z-10"
        >
          <X className="w-6 h-6" />
        </button>

       <h2 className="text-white text-3xl md:text-4xl whitespace-nowrap font-extrabold mb-6 text-center tracking-wide drop-shadow-lg">
       Danh sách phim nổi bật
      </h2>

        {/* 3. GRID PHIM (Dùng MovieCardItem) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          
          {movies.map((movie, index) => (
              <MovieCardItem 
                  key={index}
                  movie={movie}
                  isParentHovering={hoveredCardIndex === index} 
                  onHoverChange={(isHovering) => {
                    setHoveredCardIndex(isHovering ? index : null);
                  }}
                />
          ))}

        </div>
      </div>
    </div>
  );
}