import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Lock, LogIn, X } from 'lucide-react';

export default function LoginRequireDialog({ isOpen, onClose, onConfirm }) {
  // State để kiểm soát hiệu ứng Animation (Hiện/Ẩn class CSS)
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Khi mở: Bật active ngay lập tức để chạy hiệu ứng hiện
      setActive(true);
    } else {
      // Khi đóng: Tắt active để chạy hiệu ứng ẩn -> Đợi 300ms rồi mới return null
      const timer = setTimeout(() => setActive(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Nếu không mở và cũng không đang active (đã chạy xong hiệu ứng đóng) -> Không render
  if (!isOpen && !active) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* 1. LỚP PHỦ MỜ (BACKDROP) */}
      <div 
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ease-in-out
          ${isOpen ? "opacity-100" : "opacity-0"} 
        `}
        onClick={onClose} // Bấm ra ngoài thì đóng
      />

      {/* 2. HỘP THOẠI CHÍNH (MODAL) */}
      <div 
        className={`relative w-full max-w-sm bg-neutral-900 border border-red-700 rounded-2xl shadow-2xl shadow-red-900/20 overflow-hidden
          /* --- ANIMATION LOGIC --- */
          transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] 
          ${isOpen 
            ? "opacity-100 scale-100 translate-y-0"  // Trạng thái MỞ (Bung ra + Hơi nảy)
            : "opacity-0 scale-95 translate-y-4"     // Trạng thái ĐÓNG (Thu nhỏ + Trôi xuống)
          }
        `}
      >
        
        {/* Nút đóng (X) */}
        <button 
          onClick={onClose}
          className="absolute top-3 right-3 p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 flex flex-col items-center text-center">
          {/* Icon Ổ khóa (Có hiệu ứng Pulse nhẹ) */}
          <div className="relative mb-5">
            <div className="absolute inset-0 bg-red-600 blur-xl opacity-20 animate-pulse"></div>
            <div className="relative w-16 h-16 bg-gradient-to-br from-neutral-800 to-black rounded-full flex items-center justify-center ring-1 ring-white/10 shadow-lg">
               <Lock className="w-7 h-7 text-red-500" />
            </div>
            {/* Chấm đỏ nhỏ trang trí */}
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 rounded-full border-2 border-neutral-900"></div>
          </div>

          <h3 className="text-xl font-bold text-white mb-2 tracking-wide">
            Yêu cầu quyền truy cập
          </h3>
          
          <p className="text-sm text-gray-400 mb-6 leading-relaxed px-2">
            Nội dung này dành riêng cho thành viên VIP. <br/>
            Vui lòng đăng nhập để tiếp tục trải nghiệm.
          </p>

          {/* Cụm nút bấm */}
          <div className="flex flex-col w-full gap-3">
            <button
              onClick={onConfirm}
              className="group relative w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-red-900/30 hover:shadow-red-600/40 active:scale-95 overflow-hidden"
            >
              {/* Hiệu ứng ánh sáng lướt qua nút khi hover */}
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite]"></div>
              
              <LogIn className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              <span>Đăng nhập ngay</span>
            </button>
            
            <button
              onClick={onClose}
              className="w-full py-3 text-sm font-medium text-gray-500 hover:text-gray-300 transition-colors hover:underline decoration-gray-700 underline-offset-4"
            >
              Để sau
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}