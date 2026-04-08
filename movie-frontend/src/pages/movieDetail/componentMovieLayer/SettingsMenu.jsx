import React, { useState } from "react";
import { Settings, Check } from "lucide-react";

export default function SettingsMenu() {
  const [isOpen, setIsOpen] = useState(false);
  
  // State giả lập (Sau này bạn có thể truyền từ props vào)
  const [quality, setQuality] = useState("1080p");
  const [autoNext, setAutoNext] = useState(true);

  const qualities = ["1080p", "720p", "480p", "Auto"];

  return (
    <div className="relative relative-selector">
      {/* --- MENU POPUP --- */}
      {isOpen && (
        <div className="absolute bottom-full right-0 mb-3 w-48 bg-black/90 border border-white/10 rounded-lg shadow-xl backdrop-blur-md z-50 p-2 animate-in fade-in zoom-in-95 duration-200">
          
          {/* Tiêu đề Menu */}
          <div className="px-2 py-1.5 text-xs text-gray-400 font-semibold uppercase tracking-wider border-b border-white/5 mb-1">
            Tùy chọn
          </div>

          {/* Mục 1: Chọn Chất lượng */}
          <div className="mb-2">
            {qualities.map((q) => (
                <button
                    key={q}
                    onClick={() => {
                        setQuality(q);
                        setIsOpen(false); // Chọn xong tự đóng menu
                    }}
                    className={`w-full flex items-center justify-between px-2 py-2 text-sm rounded-md transition-colors ${
                        quality === q ? "bg-white/10 text-red-500 font-bold" : "text-gray-200 hover:bg-white/5"
                    }`}
                >
                    <span>{q}</span>
                    {quality === q && <Check size={14} />}
                </button>
            ))}
          </div>

          {/* Mục 2: Switch Tự động chuyển tập */}
          <div 
            onClick={() => setAutoNext(!autoNext)}
            className="flex items-center justify-between px-2 py-2 cursor-pointer hover:bg-white/5 rounded-md text-sm text-gray-200 border-t border-white/5 pt-2"
          >
            <span>Tự chuyển tập</span>
            <div className={`w-8 h-4 rounded-full relative transition-colors ${autoNext ? 'bg-red-600' : 'bg-gray-600'}`}>
                <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${autoNext ? 'left-[18px]' : 'left-0.5'}`}></div>
            </div>
          </div>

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
        title="Cài đặt chất lượng"
      >
        <Settings size={20} className={`transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`} />
        
        {/* Chữ "Chất lượng" - Ẩn trên mobile, hiện trên PC */}
        <span className="text-sm font-medium hidden sm:block">
            Chất lượng
        </span>

        {/* Badge hiển thị độ phân giải hiện tại (VD: 1080p) */}
        <span className="ml-0 sm:ml-1 text-[10px] bg-white/20 text-white px-1.5 py-0.5 rounded-md font-bold leading-none">
            {quality}
        </span>
      </button>

       {/* Overlay đóng menu */}
       {isOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)}/>
      )}
    </div>
  );
}