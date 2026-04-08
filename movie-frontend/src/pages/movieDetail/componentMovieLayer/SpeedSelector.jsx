import React, { useState } from "react";
import { Timer } from "lucide-react"; // Dùng icon Timer nhìn chuẩn nhất

export default function SpeedSelector({ currentSpeed, onSpeedChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];

  return (
    <div className="relative relative-selector">
      {/* --- MENU POPUP (Giữ nguyên logic cũ) --- */}
      {isOpen && (
        <div className="absolute bottom-full right-0 mb-3 w-28 bg-black/90 border border-white/10 rounded-lg overflow-hidden shadow-xl backdrop-blur-md z-50 flex flex-col animate-in fade-in zoom-in-95 duration-200">
          <div className="px-3 py-2 text-xs text-gray-400 font-semibold uppercase tracking-wider border-b border-white/5">
            Tốc độ phát
          </div>
          {speeds.map((speed) => (
            <button
              key={speed}
              onClick={() => {
                onSpeedChange(speed);
                setIsOpen(false);
              }}
              className={`
                px-3 py-2 text-sm text-left hover:bg-white/20 transition-colors flex justify-between items-center
                ${currentSpeed === speed ? "text-red-500 font-bold bg-white/5" : "text-gray-200"}
              `}
            >
              <span>{speed === 1 ? "Bình thường" : `${speed}x`}</span>
            </button>
          ))}
        </div>
      )}

      {/* --- NÚT BẤM CHÍNH (SỬA ĐỔI) --- */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
            flex items-center gap-2 
            px-2 py-1.5 rounded-lg
            transition-all duration-200
            ${isOpen ? "text-white bg-white/10" : "text-gray-200 hover:text-white hover:bg-white/10"}
        `}
        title="Thay đổi tốc độ phát"
      >
        <Timer size={20} />
        
        {/* Chữ "Tốc độ" - Ẩn trên mobile (hidden), hiện trên sm trở lên (sm:block) */}
        <span className="text-sm font-medium hidden sm:block">
            Tốc độ phát
        </span>

        {/* Badge hiển thị số (Ví dụ: 1.5x) nếu khác 1x */}
        {currentSpeed !== 1 && (
            <span className="ml-1 text-[10px] bg-red-600 text-white px-1.5 py-0.5 rounded-md font-bold leading-none shadow-sm">
                {currentSpeed}x
            </span>
        )}
      </button>
      
      {/* Overlay để đóng menu */}
      {isOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)}/>
      )}
    </div>
  );
}