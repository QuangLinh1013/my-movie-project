import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, Layers } from "lucide-react"; // Import icon cho đẹp

const GENRES = [
  { id: 1, name: "Hành động" },
  { id: 2, name: "Kinh dị" },
  { id: 3, name: "Hài hước" },
  { id: 4, name: "Tình cảm" },
  { id: 5, name: "Khoa học viễn tưởng" },
  { id: 6, name: "Hoạt hình" },
  { id: 7, name: "Tâm lý" },
  { id: 8, name: "Cổ trang" },
  { id: 9, name: "Hàn Quốc" },
  { id: 10, name: "Phim Mới" },
  { id: 11, name: "Gia Đình" },
  { id: 12, name: "Bom tấn" },
  
];

const GenreMenu = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // Movies fetched for a selected genre
  const [view, setView] = useState('genres'); // 'genres' | 'movies'
  const [movies, setMovies] = useState([]);
  const [moviesLoading, ] = useState(false);
  const [moviesError, setMoviesError] = useState(null);

  // Fetch movies for a genre and switch view
//   const fetchMoviesByGenre = async (genre) => {
//     setMovies([]);
//     setMoviesError(null);
//     setMoviesLoading(true);
//     setView('movies');

//     const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';
//     const endpoint = `${API_BASE}/movies/genre?type=${encodeURIComponent((genre && genre.name) || '')}`;

//     try {
//       const res = await fetch(endpoint);
//       if (!res.ok) throw new Error(`HTTP ${res.status}`);
//       const body = await res.json();

//       // expected shape: { success: true, data: [...] }
//       if (body && Array.isArray(body.data)) setMovies(body.data);
//       else if (Array.isArray(body)) setMovies(body);
//       else if (body && Array.isArray(body.movies)) setMovies(body.movies);
//       else setMovies([]);
//     } catch (err) {
//       console.error('Error fetching movies by genre:', err);
//       setMoviesError(err.message || String(err));
//     } finally {
//       setMoviesLoading(false);
//     }
//   };

  return (
    <div className="relative">
      {/* --- 1. NÚT THỂ LOẠI --- */}
      <button
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-all duration-300 ${open ? 'text-white' : 'text-gray-300'} hover:text-red-500`}
      >
        <span className=" tracking-wider text-1xl font-semibold text-white ">Thể Loại</span>
        {/* Icon mũi tên xoay khi hover */}
        <ChevronDown
          size={16}
          className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {/* --- 2. DROPDOWN AREA --- */}
      <div
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className={`absolute left-0 top-full pt-4 w-[350px] transition-all duration-300 ease-out z-50 ${open ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 translate-y-2'}`}
      >

        {/* --- 3. MENU CHÍNH --- */}
        <div className="relative bg-black/40 backdrop-blur-md border-t-2 border-red-600 rounded-lg shadow-2xl p-4">

          {/* Mũi tên nhọn chỉ lên trên (Triangle) */}
          <div className="absolute -top-[6px] left-6 w-3 h-3 bg-red-600 rotate-45"></div>

          {/* Header nhỏ trong menu */}
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/10 text-white text-xs font-semibold uppercase tracking-widest">
            <Layers size={12} />
            Danh sách thể loại
          </div>

          {/* Grid Layout (2 cột) or movie list when a genre is selected */}
          {view === 'genres' ? (
            <ul className="grid grid-cols-2 gap-2">
              {GENRES.map((genre) => (
                <li key={genre.id}>
                  <button
                    onClick={() => navigate(`/genre/${encodeURIComponent(genre.name)}`)}
                    className="
                      w-full text-left px-3 py-2 rounded-md
                      text-sm text-gray-300
                      hover:bg-white/10 hover:text-white hover:pl-4
                      transition-all duration-200
                      flex items-center justify-between
                      group
                    "
                  >
                    {genre.name}
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-2">
                <button onClick={() => { setView('genres'); setMovies([]); setMoviesError(null); }} className="text-xs text-blue-300 underline">Quay lại</button>
                <div className="text-xs text-gray-400">Kết quả: {movies.length}</div>
              </div>

              {moviesLoading ? (
                <div className="flex items-center gap-2 py-4 text-gray-400">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path></svg>
                  <span className="text-xs">Đang tải phim...</span>
                </div>
              ) : moviesError ? (
                <div className="text-sm text-red-400">Lỗi: {moviesError}</div>
              ) : movies.length > 0 ? (
                <ul className="space-y-2 max-h-64 overflow-auto">
                  {movies.map((m) => (
                    <li key={m._id || m.id || m.title}>
                      <button
                        onClick={() => {
                          // Nếu có id -> điều hướng tới chi tiết, còn không chuyển tới trang tìm kiếm theo tên
                          if (m._id || m.id) navigate(`/movie/${m._id || m.id}`);
                          else navigate(`/search?title=${encodeURIComponent(m.title || '')}`);
                        }}
                        className="w-full text-left px-2 py-1 rounded text-sm text-gray-200 hover:bg-white/5"
                      >
                        {m.title || m.name || 'Untitled'}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-sm text-gray-400">Không tìm thấy phim cho thể loại này.</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GenreMenu;