// src/pages/movieDetail/componentMovieLayer/WatchPartyButton.jsx

import React, { useState, useEffect, useRef } from "react";
import { Users, Copy, Check, Link as LinkIcon } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:8080"; // Cổng Socket của bạn

// =======================================================
// PHẦN 1: LOGIC (CUSTOM HOOK)
// Bạn sẽ dùng cái này trong MoviePlayer để điều khiển Video
// =======================================================
// eslint-disable-next-line react-refresh/only-export-components
export const useWatchParty = (videoRef) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const roomId = searchParams.get("room");
    const socketRef = useRef(null);
    const isRemoteUpdate = useRef(false); // Cờ chặn vòng lặp

    // 1. Kết nối Socket & Lắng nghe lệnh
    useEffect(() => {
        if (roomId) {
            socketRef.current = io(SOCKET_URL);
            socketRef.current.emit("join_watch_party", roomId);
            console.log("Đã tham gia phòng:", roomId);

            socketRef.current.on("receive_action", (data) => {
                isRemoteUpdate.current = true; // Đánh dấu: Đây là lệnh từ Server
                
                const video = videoRef.current;
                if (!video) return;

                if (data.action === "play") video.play();
                else if (data.action === "pause") video.pause();
                else if (data.action === "seek") {
                    if (Math.abs(video.currentTime - data.time) > 0.5) {
                        video.currentTime = data.time;
                    }
                }
            });

            return () => socketRef.current.disconnect();
        }
    }, [roomId, videoRef]);

    // 2. Hàm gửi lệnh (Dùng cho Player gọi khi user bấm)
    const emitAction = (action) => {
        if (roomId && socketRef.current && !isRemoteUpdate.current) {
            // Chỉ gửi nếu videoRef có tồn tại để lấy currentTime chuẩn
            const time = videoRef.current ? videoRef.current.currentTime : 0;
            socketRef.current.emit("send_action", { roomId, action, time });
        }
        // Reset cờ sau khi xử lý xong (quan trọng)
        if (isRemoteUpdate.current) isRemoteUpdate.current = false;
    };

    // 3. Hàm tạo phòng
    const createRoom = (movieId) => {
        const newRoomId = `party_${movieId}_${Date.now()}`;
        setSearchParams({ room: newRoomId });
    };

    return { roomId, createRoom, emitAction };
};


// =======================================================
// PHẦN 2: GIAO DIỆN (UI COMPONENT)
// Cái nút bấm hiển thị trên màn hình
// =======================================================
const WatchPartyButton = ({ roomId, onCreateRoom }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const currentLink = window.location.href;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentLink);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Click outside to close (Optional)
  useEffect(() => {
    const closePopup = (e) => {
        if (!e.target.closest("#wp-popup") && !e.target.closest("#wp-btn")) setIsOpen(false);
    };
    document.addEventListener("click", closePopup);
    return () => document.removeEventListener("click", closePopup);
  }, []);

  return (
    <div className="relative">
      <button
        id="wp-btn"
        onClick={() => setIsOpen(!isOpen)}
        className={`transition p-1 relative ${roomId ? "text-green-400 hover:text-green-300" : "hover:text-red-500 text-white"}`}
        title="Xem chung"
      >
        <Users size={22} />
        {roomId && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
        )}
      </button>

      {isOpen && (
        <div id="wp-popup" className="absolute bottom-10 left-1/2 -translate-x-1/2 mb-2 w-72 bg-black/90 border border-white/20 backdrop-blur-md rounded-xl p-4 shadow-2xl z-50 animate-in fade-in slide-in-from-bottom-2">
            <h3 className="text-white font-bold text-sm mb-2 flex items-center gap-2">
                <Users size={16} className="text-red-500"/> {roomId ? "Đang xem chung" : "Tạo phòng"}
            </h3>

            {!roomId ? (
                <div className="text-center">
                    <p className="text-gray-400 text-xs mb-3">Mời bạn bè xem cùng.</p>
                    <button onClick={onCreateRoom} className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2 px-4 rounded-lg transition flex items-center justify-center gap-2">
                        <LinkIcon size={14}/> Tạo Phòng Ngay
                    </button>
                </div>
            ) : (
                <div>
                    <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-lg border border-white/10">
                        <input type="text" value={currentLink} readOnly className="bg-transparent text-white text-xs w-full outline-none px-1 truncate"/>
                        <button onClick={handleCopy} className="p-1.5 bg-white/10 hover:bg-white/20 rounded-md transition text-white">
                            {isCopied ? <Check size={14} className="text-green-400"/> : <Copy size={14}/>}
                        </button>
                    </div>
                </div>
            )}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-black/90"></div>
        </div>
      )}
    </div>
  );
};

export default WatchPartyButton;