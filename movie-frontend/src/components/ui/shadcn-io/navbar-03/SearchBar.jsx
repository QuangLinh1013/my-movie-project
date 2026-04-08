import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search as SearchIcon, X, Loader2 } from "lucide-react"; 
import { Input } from "@/components/ui/input"; 
import { useMovies } from "../../../card 01/MovieContext";
import { useMovies1 } from '@/components/navbar/phimchieurap/Moviecontext1.jsx';

// 1. IMPORT AUTH & DIALOG
import { useAuth } from "../../../admin/sigin/AuthContext.jsx";
import LoginRequireDialog from "../../../admin/sigin/LoginRequireDialog.jsx";

const SearchBar = ({ id = "navbar-search", searchPlaceholder, className }) => {
  const navigate = useNavigate();
  const wrapperRef = useRef(null); 

  // --- STATE ---
  const [searchValue, setSearchValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // State bật tắt Dialog login
  const [showLoginDialog, setShowLoginDialog] = useState(false);

  // Lấy user từ Context
  const { user } = useAuth();

  // --- 1. GỌI API (GIỮ NGUYÊN) ---
  useEffect(() => {
    if (!searchValue.trim()) {
      setSuggestions([]);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      try {
        const url = `http://localhost:8080/movies/autocomplete?q=${encodeURIComponent(searchValue)}`;
        const res = await fetch(url);
        const data = await res.json();

        if (data.success) {
          setSuggestions(data.data || []);
          setShowSuggestions(true);
        }
      } catch (error) {
        console.error("Lỗi API:", error);
      } finally {
        setLoading(false);
      }
    }, 400); 

    return () => clearTimeout(delayDebounceFn);
  }, [searchValue]);

  // --- 2. XỬ LÝ SỰ KIỆN ---
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      setShowSuggestions(false);
      navigate(`/search?title=${encodeURIComponent(searchValue.trim())}`);
    }

  };

  // --- QUAN TRỌNG: LOGIC CLICK VÀO PHIM GỢI Ý ---
  const { movies: contextMovies } = useMovies();
  const { movies: movies1 = [] } = useMovies1();
  const combinedContextMovies = Array.isArray(contextMovies) ? [...contextMovies, ...movies1] : [...movies1];

  const handleSuggestionClick = (movie) => {
    // Đóng gợi ý trước
    setShowSuggestions(false);

    // --- BƯỚC 1: KIỂM TRA ĐĂNG NHẬP ---
    if (!user) {
        setShowLoginDialog(true); // Bật Dialog lên
        return; // Dừng lại, không chuyển trang
    }
    // --- BƯỚC 2: LẤY DỮ LIỆU TỪ MovieContext NẾU CÓ ---
    const lookupKey = String(movie._id || movie.id || movie.slug || movie.name || movie.title || '').toLowerCase();
    const matched = (combinedContextMovies || []).find((m) => {
      return [m.id, m._id, m.slug, m.title, m.name]
        .filter(Boolean)
        .map((x) => String(x).toLowerCase())
        .includes(lookupKey);
    });

    const source = matched || movie;

    const normalized = {
      ...source,
      _id: source._id || source.id,
      id: source.id || source._id,
      title: source.title || source.name || source.origin_name || '',
      originalName: source.origin_name || source.name_en || '',
      posterUrl: source.trailerUrl || source.poster_url || source.poster || source.thumb_url || '',
      thumbUrl: source.thumb_url || source.poster_url || source.poster || '',
      videoUrl: source.videoMovie || source.video_url || source.link_embed || source.link_m3u8 || source.video || '',
      trailerUrl: source.trailerUrl || source.trailer_url || source.trailer_link || '',
      duration: source.duration || source.time || 'Đang cập nhật',
      quality: source.quality || 'HD',
      lang: source.lang || 'Vietsub',
      description: source.content || source.synopsis || source.description || '',
      genres: Array.isArray(source.category) ? source.category : (Array.isArray(source.genres) ? source.genres : (source.genre || [])),
      year: source.year || source.release_year || 2024,
    };

    // Ensure MovieDetail normalizer can find the video by setting common aliases
    const videoAlias = normalized.videoUrl || normalized.video_url || normalized.link_embed || normalized.link_m3u8 || normalized.videoMovie || '';
    if (videoAlias) {
      normalized.video_url = normalized.video_url || videoAlias;
      normalized.link_embed = normalized.link_embed || videoAlias;
      normalized.link_m3u8 = normalized.link_m3u8 || videoAlias;
      normalized.videoMovie = normalized.videoMovie || videoAlias;
    }
    normalized.trailerUrl = normalized.trailerUrl || normalized.trailer_url || normalized.trailer_link || '';

    console.log('Navigating with data (from context if available):', normalized);

    const idOrSlug = normalized._id || normalized.slug || encodeURIComponent(normalized.title || 'movie');
    navigate(`/movie/${idOrSlug}`, { state: { movie: normalized } });
  };

  // Hàm khi bấm nút "Đăng nhập ngay" trong Dialog
  const handleConfirmLogin = () => {
    setShowLoginDialog(false);
    navigate("/login");
  };

  // --- XỬ LÝ CLICK OUTSIDE (GIỮ NGUYÊN) ---
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [wrapperRef]);

  const handleClear = () => {
    setSearchValue("");
    setSuggestions([]);
  };

  return (
    <div ref={wrapperRef} className={`relative w-full ${className || ''}`}>
      
      {/* --- THÊM DIALOG VÀO ĐÂY --- */}
      <LoginRequireDialog 
        isOpen={showLoginDialog} 
        onClose={() => setShowLoginDialog(false)} 
        onConfirm={handleConfirmLogin}
      />

      {/* INPUT */}
      <div className="relative w-full group">
    {/* Input Field */}
    <Input
        id={`input-${id}`}
        className="
           peer h-10 w-full
            rounded-lg                  /* Bo góc nhẹ, vuông vức hơn */
            bg-neutral-800/50           /* Nền xám tối, hơi trong */
            border-0             /* Bỏ viền bao quanh */
            border-b-2 border-transparent /* Chuẩn bị sẵn đường kẻ dưới */
            !ring-0 !ring-offset-0           /* Xóa vòng ring mặc định của tailwind */
            
            text-sm md:text-base text-white
            ps-10 pe-10
            placeholder:text-neutral-500
            
            /* Hiệu ứng Focus */
            focus-visible:ring-0        /* Tắt ring mặc định */
            focus-visible:bg-neutral-800 /* Nền đậm hơn khi focus */
            focus-visible:border-red-500 /* Chỉ hiện đường kẻ đỏ ở dưới đáy */
            
            transition-all duration-200
            [&::-webkit-search-cancel-button]:appearance-none
        "
        placeholder={searchPlaceholder || "Tìm kiếm phim..."}
        type="search"
        autoComplete="off"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => { if (suggestions.length > 0) setShowSuggestions(true); }}
    />

    {/* Search Icon - Tinh chỉnh vị trí */}
    <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3">
         {loading ? (
            <Loader2 className="animate-spin text-red-500" size={18} />
        ) : (
            <SearchIcon 
                size={18} 
                className="text-neutral-300 peer-focus:text-red-500 transition-colors duration-200" 
            />
        )}
    </div>

    {/* Clear Button - Vuông vức theo style */}
    {searchValue && (
        <div 
            onClick={handleClear}
            className="cursor-pointer absolute inset-y-0 end-0 flex items-center justify-center pe-3"
        >
            <div className="p-1 rounded-md hover:bg-white/10 text-neutral-400 hover:text-white transition-all">
                <X size={16} />
            </div>
        </div>
    )}
</div>

      {/* DROPDOWN GỢI Ý */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 z-50 bg-black/80 backdrop-blur-xl border border-red-800/50 rounded-lg shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
           <ul>
            {suggestions.map((movie) => (
              <li key={movie._id || movie.id}>
                <button
                  onMouseDown={(e) => { e.preventDefault(); handleSuggestionClick(movie); }}
                  // Gọi hàm đã sửa logic login
                //  onClick={() => handleSuggestionClick(movie)}
                  
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/10 transition-colors text-left border-b border-white/5 last:border-0"
                >
                  {/* Ảnh nhỏ */}
                  <div className="w-10 h-14 bg-gray-800 rounded overflow-hidden flex-shrink-0 border border-white/10">
                    <img 
                        src={movie.thumb_url || movie.poster_url || "https://via.placeholder.com/50x75"} 
                        alt="" 
                        className="w-full h-full object-cover"
                        onError={(e) => e.target.style.display = 'none'} 
                    />
                  </div>
                  {/* Tên phim */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white text-sm font-bold truncate group-hover:text-red-500">
                        {movie.name || movie.title}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1 flex gap-2">
                        <span>{movie.year || "2026"}</span>
                        <span>•</span>
                        <span className="text-green-400">{movie.quality || "HD"}</span>
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchBar;