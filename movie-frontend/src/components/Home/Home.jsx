import React, { useState, useRef, useEffect } from "react";
import axios from "axios"; // Cần import axios
import NavBar from "../navbar/NavBar.jsx";
import { Play, Info, Volume2, VolumeX, ChevronLeft, ChevronRight, Loader2 } from "lucide-react"; 
import SliderMovie1 from "../card 01/Slidemovie1.jsx"; 

export default function Home() {
  // --- STATE ---
  const [videoList, setVideoList] = useState([]); // Chứa danh sách video từ API
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0); 
  const [isMuted, setIsMuted] = useState(true); 
  const [loading, setLoading] = useState(true); // Trạng thái loading
  const videoRef = useRef(null);

  // --- 1. GỌI API LẤY VIDEO ---
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await axios.get('http://localhost:8080/trailer/video-list');
        if (res.data && res.data.length > 0) {
            setVideoList(res.data);
        }
      } catch (error) {
        console.error("Lỗi tải video nền:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, []);

  // --- HÀM XỬ LÝ ---
  
  const handleNext = () => {
    if (videoList.length === 0) return;
    setCurrentVideoIndex((prev) => (prev + 1) % videoList.length);
  };

  const handlePrev = () => {
    if (videoList.length === 0) return;
    setCurrentVideoIndex((prev) => (prev - 1 + videoList.length) % videoList.length);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
  };

  // --- RENDERING ---

  // Nếu đang tải hoặc không có video nào
  if (loading) return <div className="h-screen bg-black flex items-center justify-center"><Loader2 className="text-white animate-spin" /></div>;
  if (videoList.length === 0) return <div className="h-screen bg-black text-white flex items-center justify-center">Chưa có video nào trong Database</div>;

  // Lấy video hiện tại
  const currentVideo = videoList[currentVideoIndex];

  return (
    <div className="relative w-full h-screen overflow-hidden font-sans">
       
      {/* 1. VIDEO NỀN (Lấy từ Cloudinary) */}
      <video
          key={currentVideo.id} // Quan trọng: Dùng ID để React biết render lại khi đổi phim
          ref={videoRef}
          className="absolute -top-6 left-0 w-full h-full object-cover -z-20 transition-opacity duration-500"
          autoPlay
          loop
          muted={isMuted}
          playsInline
        >
          {/* URL Video lấy từ Database */}
          <source src={currentVideo.video_url} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

      {/* 2. LỚP PHỦ MỜ */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>

      {/* 3. NAVBAR */}
      <div className="relative z-40">
        <NavBar />
      </div>

      {/* 4. CỤM NÚT ĐIỀU KHIỂN */}
      <div className="absolute left-12 top-100 z-40 flex items-center gap-3">
        {/* Nút Prev */}
        <button 
          onClick={handlePrev}
          className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md border border-white/20 transition-all hover:scale-110"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Nút Next */}
        <button 
          onClick={handleNext}
          className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md border border-white/20 transition-all hover:scale-110"
        >
          <ChevronRight size={24} />
        </button>

        {/* Vạch ngăn cách nhỏ */}
        <div className="w-[1px] h-6 bg-white/30 mx-1"></div>

        {/* Nút Loa */}
        <button
          onClick={toggleMute}
          className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md border border-white/20 transition-all hover:scale-110"
        >
          {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>
      </div>

      {/* 5. NỘI DUNG CHỮ */}
      <div className="relative z-30 flex items-center h-3/4 pl-12"> 
          <div className="max-w-3xl space-y-2 -mt-22">
            
            {/* 1. Badge Neon */}
            <div className="inline-flex items-center gap-2 whitespace-nowrap px-4 py-1.5 rounded-full border border-white/10 bg-black/50 backdrop-blur-md shadow-lg mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
              <span className="text-gray-200 text-[11px] font-bold tracking-[0.25em] uppercase border-l border-white/20 pl-2 ml-1">
                Coming Soon 2026
              </span>
            </div>

            {/* 2. Tiêu đề */}
            <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-none tracking-tight">
            <span 
                className="block font-extrabold text-white whitespace-nowrap drop-shadow-[0_4px_0_rgba(0,0,0,0.5)]"
                style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}
              >
                {currentVideo.title}
              </span>
                    <span className="text-3xl md:text-4xl whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-400 font-bold mt-4 block">
                      SẮP SỬA RA MẮT
            </span>
            </h1>

            {/* 3. Divider trang trí */}
            <div className="w-64 h-1 bg-gradient-to-r from-red-600 to-transparent my-2"></div>

            {/* 4. Mô tả */}
          </div>
        </div>

      {/* 6. SLIDER MOVIE */}
      <div className="absolute bottom-0 w-full z-30 pb-4 pl-4">
         <SliderMovie1 
           category="Phim Mới" 
           title="Trailer Phim Tết 2026"
         />
      </div>

    </div>
  );
}