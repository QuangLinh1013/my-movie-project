import React, { useState, useEffect, useMemo } from "react";
import NavBar from "@/components/navbar/NavBar";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { Loader2, ChevronLeft } from "lucide-react"; 
import MoviePlayer from "./MoviePlayer";
import EpisodeList from "./EpisodeList";
import MovieInfo from "./MovieInfo";
import Slidemovie1 from "@/components/card 01/Slidemovie1";
import axiosClient from "../../utils/axiosClient";


// --- HÀM CHUẨN HÓA DỮ LIỆU ---
const normalizeMovieData = (raw) => {
  if (!raw) return null;
  return {
    id: raw._id || raw.id,
    title: raw.name || raw.title || raw.origin_name || "Đang cập nhật",
    videoUrl: raw.video_url || raw.link_embed || raw.link_m3u8 || raw.videoMovie || raw.trailerUrl || "",
    trailerUrl: raw.trailer_url || raw.trailer_link || raw.trailerUrl || "",
    episodes: raw.episodes || raw.ep || 1,
    description: raw.description || raw.content || "Chưa có mô tả",
    ...raw 
  };
};

export default function MovieDetail() {
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  // --- LOGIC TẢI PHIM ---
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        let rawData = null;
        if (location.state?.movie) {
           rawData = location.state.movie;
        } else {
          const response = await axiosClient.get(`/movies/${slug}`);
           const data = response.data;
           rawData = data.data || data;
        }
        setMovie(normalizeMovieData(rawData));
      } catch (error) {
        console.error("Lỗi tải phim:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [slug, location.state]);

  // --- LOGIC TẠO LIST TẬP ---
  const episodes = useMemo(() => {
    if (!movie) return [];
    const epCount = Number(movie.episodes);
    if (isNaN(epCount) || epCount <= 1) {
      return [{ id: movie.id || 1, title: "Tập Full", videoUrl: movie.videoUrl || "" }];
    }
    return Array.from({ length: epCount }).map((_, i) => ({
      id: i + 1,
      title: `Tập ${i + 1}`,
      videoUrl: movie.videoUrl || "",
    }));
  }, [movie]);

  // --- LOGIC CHỌN TẬP ---
  const [currentEpisode, setCurrentEpisode] = useState(null);
  useEffect(() => {
    if (episodes && episodes.length > 0) {
      setCurrentEpisode(episodes[0]);
    }
  }, [episodes]);

  // --- LOADING ---
  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
         <Loader2 className="animate-spin text-red-600" size={40} />
      </div>
    );
  }

  // --- ERROR ---
  if (!movie || !currentEpisode) {
    return (
      <div className="min-h-screen bg-black text-white p-20 text-center">
          <h1>Không tìm thấy phim</h1>
          <button onClick={() => navigate("/")}>Về trang chủ</button>
      </div>
    );
  }

  return (
    <div key={slug} className="bg-[#0f0f0f] min-h-screen text-white animate-in fade-in duration-500 overflow-x-hidden">
      
      {/* 1. NAVBAR (Đặt fixed để luôn nổi hoặc để relative nếu muốn cuộn mất) */}
      <div className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/80 to-transparent">
        {/* <NavBar /> */}
      </div>

      {/* 2. KHUNG PLAYER TOÀN MÀN HÌNH (CHIẾM 85% CHIỀU CAO) */}
      <div className="relative w-screen left-[50%] right-[50%] -ml-[50vw] -mr-[50vw] h-[100vh] mt-0 bg-black group">
          
          {/* Nút quay lại (Nổi lên trên Video) */}
          <button
            onClick={() => navigate(-1)}
            className="absolute top-23 left-6 z-40 bg-black/40 hover:bg-red-600/80 p-2 rounded-full backdrop-blur-md transition-all text-white border border-white/10 group-hover:opacity-100 opacity-0 duration-300"
          >
            <ChevronLeft size={28} />
          </button>

          {/* Player Component - Full Width/Height */}
          <MoviePlayer
            key={`${movie.id}-${currentEpisode.id}`}
            movie={{
              ...movie,
              videoMovie: currentEpisode.videoUrl,
              trailerUrl: movie.trailerUrl,
            }}
            // Lưu ý: CSS bên trong MoviePlayer cần để w-full h-full
          />
          
          {/* Hiệu ứng mờ dần ở đáy player để nối liền với nội dung dưới */}
          <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#0f0f0f] to-transparent pointer-events-none"></div>
      </div>

      {/* 3. NỘI DUNG THÔNG TIN (KÉO XUỐNG LÀ THẤY) */}
      <div className="max-w-[1600px] mx-auto px-2 -py-4">
        {/* <div className="flex flex-col lg:flex-row gap-10">
            <div className="flex-1 space-y-6 -mt-10">
                <div>
                    <h1 className="text-4xl md:text-3xl font-bold mb-3 text-red-500 text-semibold leading-tight">
                        {movie.title}
                    </h1>
                    <div className="flex items-center gap-4 text-gray-400 text-sm">
                        <span className="border border-gray-600 px-2 py-0.5 rounded">HD</span>
                        <span>{movie.year || "2026"}</span>
                        <span>•</span>
                        <span className="text-green-400 font-medium">Đang phát...</span>
                    </div>
                </div>
            </div>
        </div> */}
        {/* 4. CÁC PHIM LIÊN QUAN */}
        <div className="-mt-28 pt-25 border-t  border-gray-800">
             <Slidemovie1 
                key={movie.category} 
                title={"Có thể bạn sẽ thích"}
                category={movie.category || movie.genres?.[0]}
            />
        </div>
        
      </div>
     
    </div>
  );
}