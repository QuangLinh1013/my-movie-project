"use client";
import React, { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { Loader2, AlertCircle } from "lucide-react"; // Import icon (hoặc dùng text nếu chưa cài)

export default function VideoPlayer({ url }) {
  const videoRef = useRef(null);
  const hlsRef = useRef(null); // Lưu trữ instance HLS để quản lý cleanup tốt hơn
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Reset trạng thái khi đổi URL
    setIsLoading(true);
    setError(null);

    // Cleanup HLS cũ nếu có trước khi tạo cái mới
    if (hlsRef.current) {
      hlsRef.current.destroy();
    }

    // 1. Nếu không có URL
    if (!url) {
      setIsLoading(false);
      return;
    }

    // 2. Cấu hình HLS (Chrome, Firefox, Edge, Android...)
    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true, // Tăng hiệu năng
        lowLatencyMode: true, // Chế độ độ trễ thấp cho Live TV
        backBufferLength: 90, // Giữ lại 90s buffer phía sau để tua lại mượt
      });
      
      hlsRef.current = hls;
      hls.loadSource(url);
      hls.attachMedia(video);

      // --- SỰ KIỆN QUAN TRỌNG ---
      
      // A. Khi bắt đầu load được dữ liệu
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setIsLoading(false);
        // Cố gắng phát video
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch((e) => {
            console.log("Autoplay bị chặn, cần tắt tiếng:", e);
            // Mẹo: Nếu autoplay lỗi, thử mute rồi play lại
            video.muted = true;
            video.play();
          });
        }
      });

      // B. Xử lý lỗi (Mạng yếu, Stream die) - "Tự hồi phục"
      hls.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              console.log("Lỗi mạng, đang thử kết nối lại...");
              hls.startLoad(); // Thử load lại stream
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              console.log("Lỗi giải mã media, đang khôi phục...");
              hls.recoverMediaError(); // Thử sửa lỗi media
              break;
            default:
              console.error("Lỗi không thể hồi phục, hủy stream.");
              hls.destroy();
              setError("Kênh này hiện đang gặp sự cố.");
              break;
          }
        }
      });

    } 
    // 3. Hỗ trợ Safari (Native HLS)
    else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = url;
      video.addEventListener("loadedmetadata", () => {
        setIsLoading(false);
        video.play().catch(() => {
           video.muted = true; // Fallback cho Safari
           video.play();
        });
      });
      
      // Bắt lỗi trên Safari
      video.addEventListener("error", () => {
         setError("Không thể phát video trên trình duyệt này.");
         setIsLoading(false);
      });
    }

    // 4. Lắng nghe sự kiện Waiting/Playing của thẻ Video để hiện Loading Spinner
    const handleWaiting = () => setIsLoading(true);
    const handlePlaying = () => setIsLoading(false);
    
    video.addEventListener("waiting", handleWaiting);
    video.addEventListener("playing", handlePlaying);

    // CLEANUP
    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
      video.removeEventListener("waiting", handleWaiting);
      video.removeEventListener("playing", handlePlaying);
    };
  }, [url]);

  return (
    <div className="flex w-full h-full bg-black relative overflow-hidden group">
      
      {/* 1. Màn hình chờ / Loading Spinner */}
      {isLoading && !error && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm transition-all">
          <Loader2 className="w-10 h-10 text-red-600 animate-spin mb-2" />
          <p className="text-white text-xs font-medium animate-pulse">Đang tải tín hiệu...</p>
        </div>
      )}

      {/* 2. Màn hình báo lỗi */}
      {error && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-neutral-900 text-white">
          <AlertCircle className="w-10 h-10 text-red-500 mb-2" />
          <p className="text-sm font-semibold">{error}</p>
          <p className="text-xs text-gray-500 mt-1">Vui lòng chọn kênh khác</p>
        </div>
      )}

      {/* 3. Màn hình chưa có URL */}
      {!url && !isLoading && !error && (
        <div className="absolute inset-0 z-10 flex items-center justify-center text-gray-500 bg-black">
          <div className="text-center">
             <div className="text-4xl mb-2">📺</div>
             <p className="text-sm">Vui lòng chọn kênh để xem</p>
          </div>
        </div>
      )}

      {/* 4. PLAYER CHÍNH */}
      <video
        ref={videoRef}
        controls
        autoPlay
        playsInline // Quan trọng cho iPhone không bị fullscreen
        className="w-full h-full object-contain focus:outline-none"
      />
    </div>
  );
}