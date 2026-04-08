import React, { useState, useRef, useEffect } from "react"; // Nhớ thêm useEffect
import { 
  Play, Pause, Volume2, VolumeX, Maximize, 
  RotateCcw, RotateCw, SkipForward, Bookmark 
} from "lucide-react"; 
import BookmarkButton from "../admin/account/component/watch-layter/BookmarkButton";
import Navabar from "../../components/navbar/NavBar.jsx";
import SpeedSelector from "./componentMovieLayer/SpeedSelector.jsx";
import SettingsMenu from "./componentMovieLayer/SettingsMenu.jsx";

export default function MoviePlayer({ movie, }) {
  const videoRef = useRef(null);
  const playerContainerRef = useRef(null);
  const controlsTimeoutRef = useRef(null); // 1. Ref mới để lưu bộ đếm giờ

  // --- STATE ---
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(1);
  const src = movie?.videoMovie || movie?.videoUrl || ""; 
  const isEmbed = src.includes("youtube.com") || src.includes("youtu.be") || src.includes("embed");

  // --- LOGIC MỚI: TỰ ĐỘNG ẨN KHI KHÔNG DI CHUỘT ---
  const handleMouseMove = () => {
    // Luôn hiện controls khi chuột di chuyển
    setShowControls(true);

    // Xóa bộ đếm cũ (nếu có)
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }

    // Nếu đang Play thì mới đếm ngược để ẩn (Pause thì luôn hiện)
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000); // 3000ms = 3 giây
    }
  };

  // useEffect để xử lý khi trạng thái Play/Pause thay đổi
  useEffect(() => {
    if (!isPlaying) {
      // Nếu đang Pause: Luôn hiện, xóa hẹn giờ ẩn
      setShowControls(true);
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    } else {
      // Nếu bắt đầu Play lại: Kích hoạt hẹn giờ ẩn ngay
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 2000);
    }

    // Cleanup khi component unmount
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, [isPlaying]);


  // --- CÁC HÀM CŨ GIỮ NGUYÊN ---
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (e) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) videoRef.current.currentTime = time;
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) setDuration(videoRef.current.duration);
  };

  const skip = (amount) => {
    if (videoRef.current) {
        const t = videoRef.current.currentTime + amount;
        videoRef.current.currentTime = Math.min(Math.max(0, t), duration);
        setCurrentTime(videoRef.current.currentTime); 
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      setIsMuted(newVolume === 0);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) playerContainerRef.current?.requestFullscreen();
    else document.exitFullscreen();
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };
  const handleSpeedChange = (rate) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
        videoRef.current.playbackRate = rate;
    }
};
  if (isEmbed) {
    // ... code iframe giữ nguyên
    let embedSrc = src;
    if (src.includes("watch?v=")) embedSrc = src.replace("watch?v=", "embed/");
    else if (src.includes("youtu.be/")) embedSrc = src.replace("youtu.be/", "www.youtube.com/embed/");
    return <iframe src={embedSrc} className="w-full h-full bg-black" allowFullScreen allow="autoplay; encrypted-media" />;
  }

  return (
    <div 
      ref={playerContainerRef}
      // QUAN TRỌNG: Thêm sự kiện onMouseMove và class ẩn con trỏ chuột
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setShowControls(false)} // Vẫn giữ cái này cho chế độ thường
      className={`relative w-full h-full bg-black group overflow-hidden select-none 
        ${!showControls ? 'cursor-none' : ''} 
      `} 
      // cursor-none: Ẩn luôn con trỏ chuột khi controls ẩn (giống Netflix)
    >
      <video
        ref={videoRef}
        src={src}
        className="w-full h-full object-contain cursor-pointer"
        onClick={togglePlay}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
        muted={isMuted}
        autoPlay
        playsInline
      />

      {/* LỚP PHỦ CONTROLS */}
      {/* Thêm pointer-events-none khi ẩn để chuột không bấm nhầm vào nút khi nó đang mờ */}
      <div className={`absolute bottom-0 left-0 right-0 px-4 pb-4 pt-14 bg-gradient-to-t from-black/90 via-black/60 to-transparent transition-opacity duration-500 
          ${showControls ? "opacity-100" : "opacity-0 pointer-events-none"}`
      }>
        
        <div className="absolute top-0 left-0 right-0 "> 
            <Navabar />
        </div>

        {/* --- THANH TUA (PROGRESS BAR) --- */}
        <div className="relative group/progress w-full h-4 flex items-center cursor-pointer mb-2">
          <input
            type="range"
            min="0"
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="absolute top-0 left-0 w-full h-full opacity-0 z-10 cursor-pointer"
            // Khi đang kéo thanh tua, phải giữ controls luôn hiện
            onMouseDown={() => {
                if(controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
                setShowControls(true);
            }}
            onMouseUp={handleMouseMove} // Thả tay ra thì đếm ngược lại
          />
          <div className="w-full h-1 bg-white/20 rounded-lg group-hover/progress:h-1.5 transition-all duration-200 backdrop-blur-sm">
             <div 
               className="h-full bg-red-600 rounded-lg relative"
               style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
             >
               <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-red-600 border-2 border-white rounded-full scale-0 group-hover/progress:scale-100 transition-transform duration-200 shadow-md"></div>
             </div>
          </div>
        </div>

        {/* --- HÀNG NÚT CHỨC NĂNG --- */}
        <div className="flex items-center justify-between text-white gap-2 md:gap-4">
          <div className="flex items-center gap-3 md:gap-5 flex-1 min-w-0">
            <button onClick={togglePlay} className="hover:text-red-500 transition-colors flex-shrink-0">
              {isPlaying ? <Pause size={30} fill="currentColor" /> : <Play size={30} fill="currentColor" />}
            </button>
            <div className="flex flex-col min-w-0 pl-3 border-l-4 border-red-600 mr-2">
                <h3 className="font-bold text-sm md:text-base text-white truncate max-w-[120px] md:max-w-[250px]">
                    {movie?.name || movie?.title || "Đang tải..."}
                </h3>
                <div className="flex items-center gap-2 text-[10px] md:text-xs text-gray-300 truncate">
                    <span>{movie.year || "2024"}</span>
                    <span>•</span>
                    <span className="capitalize">{movie.genre || "Phim Mới"}</span>
                </div>
            </div>
            <div className="flex items-center gap-3 md:gap-4">
                <div className="flex items-center gap-2">
                    <button onClick={() => skip(-10)} className="hover:text-red-500 transition hidden sm:block p-1">
                        <RotateCcw size={18} />
                    </button>
                    <button onClick={() => skip(10)} className="hover:text-red-500 transition hidden sm:block p-1">
                        <RotateCw size={18} />
                    </button>
                </div>
                <div className="flex items-center gap-2 group/vol">
                    <button onClick={() => setIsMuted(!isMuted)} className="hover:text-gray-300">
                        {isMuted || volume === 0 ? <VolumeX size={22} /> : <Volume2 size={22} />}
                    </button>
                    <div className="w-0 overflow-hidden group-hover/vol:w-20 transition-all duration-300">
                        <input 
                            type="range" min="0" max="1" step="0.1" 
                            value={isMuted ? 0 : volume} 
                            onChange={handleVolumeChange}
                            className="w-20 h-1 accent-red-700 cursor-pointer bg-white/20 rounded-lg appearance-none"
                        />
                    </div>
                </div>
                <div className="text-xs md:text-sm font-medium text-gray-300 whitespace-nowrap">
                    {formatTime(currentTime)} / {formatTime(duration)}
                </div>
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-4 flex-shrink-0">
            <div className=" transition">
                 <BookmarkButton movieId={movie?.id || movie?.movie_id} size={22} />
            </div>
            
            <div className="w-px h-4 bg-white/80 "></div>
                {/* 3. Tốc độ phát */}
                 <SpeedSelector 
                currentSpeed={playbackRate} 
                onSpeedChange={handleSpeedChange} 
                  />
             <div className="w-px h-4 bg-white/80 "></div>
            {/* 4. Cài đặt */}
              <SettingsMenu />
              <div className="w-px h-4 bg-white/80 "></div>
              <button onClick={toggleFullscreen} className="hover:text-red-700 transition p-1">
                <Maximize size={24} />
              </button>
            </div>
          </div>
      </div>
      
      {!isPlaying && (
         <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div className="bg-black/40 p-5 rounded-full backdrop-blur-sm border border-white/10 shadow-2xl">
                <Play size={38} fill="white" className="text-white ml-1" />
            </div>
         </div>
      )}
    </div>
  );
}