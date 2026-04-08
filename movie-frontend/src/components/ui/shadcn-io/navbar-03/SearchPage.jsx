import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom"; // Bỏ useNavigate vì không cần đá user đi nữa
import { Loader2, Search as SearchIcon } from "lucide-react"; // Bỏ icon Lock
import { useMovies1 } from '@/components/navbar/phimchieurap/Moviecontext1.jsx';
import HoverCard1 from "../../../card 01/HoverCard1";
import NavBar from "../../../navbar/NavBar";
import Footer from "../../../footer/Footer.jsx";
import { useMovies } from "../../../card 01/MovieContext";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  
  // Lấy từ khóa tìm kiếm từ URL
  const query =
    searchParams.get("q") ||
    searchParams.get("title") ||
    searchParams.get("keyword") ||
    "";
    
  // Lấy dữ liệu phim từ Context
  const { movies: allMovies } = useMovies();
  const { movies: movies1 = [] } = useMovies1();
  
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // --- EFFECT TÌM KIẾM (Chạy luôn, không cần check login) ---
  useEffect(() => {
    setLoading(true);

    // Nếu không có từ khóa -> trả về rỗng
    if (!query.trim()) {
      setMovies([]);
      setLoading(false);
      return;
    }

    const q = query.toLowerCase();
    
    // Gộp data từ 2 nguồn (nếu có)
    const combined = Array.isArray(allMovies) ? [...allMovies, ...movies1] : [...movies1];
    
    // Logic lọc phim
    const filtered = (combined || []).filter((m) => {
      const title = (m.title || m.name || "").toString().toLowerCase();
      const slug = (m.slug || m.name_url || m.url || m.id || "").toString().toLowerCase();
      // Tìm theo tên hoặc đường dẫn (slug)
      return title.includes(q) || slug.includes(q);
    });

    // Map dữ liệu về chuẩn chung để hiển thị
    const mappedMovies = filtered.map((movie) => ({
      ...movie,
      id: movie.id || movie._id,
      slug: movie.slug || movie.name_url || movie.url || movie.id,
      title: movie.title || movie.name || "Chưa có tên",
      trailerUrl:
        movie.trailerUrl || movie.poster_url || movie.poster || movie.image || movie.thumbnail ||
        "https://via.placeholder.com/300x450?text=No+Image",
      videoMovie: movie.videoMovie || movie.video_url || movie.link_embed || movie.link_m3u8 || "",
      rating: movie.rating || 0,
      genre: movie.genre || (movie.genres?.[0]) || "Phim Mới",
      duration: movie.duration || "N/A",
      episodes: movie.episodes || 1,
    }));

    // Lọc trùng lặp (nếu cần thiết)
    const uniqueMovies = mappedMovies.filter((v,i,a)=>a.findIndex(v2=>(v2.slug===v.slug))===i);

    setMovies(uniqueMovies);
    setLoading(false);
    
  }, [query, allMovies, movies1]); // Chỉ chạy lại khi từ khóa hoặc dữ liệu phim thay đổi

  return (
    <div className="min-h-screen bg-[#141414] text-white flex flex-col font-sans">
      <NavBar />
      
      {/* --- CONTENT CONTAINER --- */}
      <div className="flex-grow pt-32 px-4 md:px-12 pb-20 w-full max-w-[1600px] mx-auto">
        
        {/* HEADER KẾT QUẢ */}
        <div className="mb-10 border-b border-neutral-800 pb-6">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Kết quả cho: <span className="text-red-600 italic">"{query}"</span>
          </h2>
        </div>

        {/* --- HIỂN THỊ KẾT QUẢ (Không điều kiện User) --- */}
        {loading ? (
            // TRẠNG THÁI ĐANG TẢI
            <div className="flex flex-col justify-center items-center h-80">
                <div className="relative">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-red-600 border-opacity-80"></div>
                </div>
                <p className="mt-6 text-neutral-500 animate-pulse tracking-widest uppercase text-xs font-bold">Đang tìm dữ liệu...</p>
            </div>
        ) : movies.length > 0 ? (
            // CÓ KẾT QUẢ -> HIỆN GRID
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-10 animate-fade-in-up">
                {movies.map((movie) => (
                <Link 
                    key={movie.id} 
                    to={`/movie/${movie.slug}`}
                    className="group block relative z-0 hover:z-50 transition-all duration-300 transform hover:scale-105"
                >
                    {/* Thẻ phim (HoverCard1) sẽ tự lo việc hiển thị hoặc khóa chức năng bên trong nó */}
                    <HoverCard1 movie={movie} />
                </Link>
                ))}
            </div>
        ) : (
            // KHÔNG CÓ KẾT QUẢ
            <div className="flex flex-col items-center justify-center h-80 text-center space-y-4">
                <div className="bg-neutral-800/50 p-6 rounded-full">
                  <SearchIcon className="h-16 w-16 text-neutral-500" />
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-neutral-300">Không tìm thấy kết quả</h3>
                    <p className="text-neutral-500 mt-2 max-w-md mx-auto">
                        Không có phim nào khớp với từ khóa "<span className="text-white">{query}</span>".
                    </p>
                </div>
            </div>
        )}
        
      </div>

      <Footer />
    </div>
  );
};

export default SearchPage;