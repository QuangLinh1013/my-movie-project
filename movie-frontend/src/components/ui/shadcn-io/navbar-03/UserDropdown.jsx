import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, LogOut, ChevronDown, UserCog, Crown, HelpCircle,History, Tv,SquarePlus,Trash2, ListVideo, CircleUser, Bell} from "lucide-react";
import { useAuth } from "../../../admin/sigin/AuthContext.jsx";

export default function UserDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isGoogleUser = user?.avatar?.includes('googleusercontent.com');
  const handleIconClick = () => {
    if (!user) {
      navigate("/login");
    } else {
      setIsOpen(!isOpen);
    }
  };
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  // --- HÀM KIỂM TRA QUYỀN ADMIN ---
  // Kiểm tra cả chữ hoa và thường để chắc chắn
  const isAdmin = user && (user.role === 'Admin' || user.role === 'admin');
  return (
    <div className="relative -ml-8" ref={dropdownRef}>
      {/* --- TRIGGER BUTTON --- */}
      <button
        onClick={handleIconClick}
        className={`flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full transition-all duration-300 border
            ${isOpen
              ? "bg-white/10 border-white/20 text-white" 
              : "bg-transparent border-transparent hover:bg-white/5 hover:border-white/10 text-gray-300 hover:text-white"} 
        `}
      >
        {/* 👇 ĐÃ SỬA: Code an toàn, kiểm tra user tồn tại trước rồi mới lấy avatar */}
        <div className="relative cursor-pointer">
  {/* Hiệu ứng bóng đỏ mờ phía sau (Glow) */}
  <div className="absolute inset-0 bg-red-600 rounded-full blur opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>

  {/* Phần Avatar chính */}
  <div className="relative h-10 w-10 rounded-full overflow-hidden border border-white/10 shadow-lg shadow-black/50">
    {user && user.avatar ? (
       <img 
          src={user.avatar} 
          referrerPolicy="no-referrer"
          alt="Avatar" 
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
       />
    ) : null}

    {/* Fallback */}
    <div 
  className="w-full h-full bg-transparent flex items-center justify-center"
  style={{ display: user && user.avatar ? 'none' : 'flex' }}
>
  {/* Icon màu hồng đỏ, nét mảnh */}
  <CircleUser className="w-full h-full text-white drop-shadow-[0_0_5px_rgba(244,63,94,0.4)]" strokeWidth={1.2} />
</div>
  </div>
</div>
        
        <span className="hidden md:block text-sm text-white font-semibold tracking-wide truncate max-w-[100px]">
          {user ? user.username : "Đăng nhập"}
        </span>
        
        {user && (
           <ChevronDown className={`size-4 text-gray-300 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
        )}
      </button>

      {/* --- PREMIUM DROPDOWN MENU --- */}
      <div
        className={`absolute right-0 mt-4 w-64
          bg-neutral-900/100 backdrop-blur-xl
          border border-white/10
          shadow-2xl shadow-black/50
          rounded-2xl
          overflow-hidden origin-top-right transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] z-50
          ${isOpen && user ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"}
        `}
      >
        {user && (
          <div className="p-2">
            {/* Header User Info */}
            <div className="group relative p-4 mb-4 bg-gradient-to-r from-[#252525] to-[#1a1a1a] rounded-2xl border border-white/10 hover:border-red-500/30 transition-all duration-300 shadow-xl overflow-hidden">
    
    {/* Hiệu ứng Glow nền nhẹ khi hover */}
    <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

    <div className="relative flex items-center gap-4">
        {/* --- PHẦN AVATAR --- */}
        <div className="relative shrink-0">
            {user.avatar ? (
                // TRƯỜNG HỢP 1: CÓ ẢNH (Google hoặc Upload)
                <img 
                    src={user.avatar} 
                    referrerPolicy="no-referrer" // Quan trọng cho ảnh Google
                    alt={user.username}
                    className="h-14 w-14 rounded-full object-cover border-2 border-white/10 group-hover:border-red-500/50 transition-colors shadow-lg"
                    onError={(e) => {
                        // Nếu ảnh lỗi -> ẩn ảnh đi để hiện fallback bên dưới (hoặc thay bằng ảnh default)
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex'; // Hiện thằng fallback
                    }}
                />
            ) : null}

            {/* TRƯỜNG HỢP 2: FALLBACK (Hiện chữ cái đầu nếu không có ảnh hoặc ảnh lỗi) */}
            <div 
                className="h-14 w-14 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center border border-white/10 shadow-inner"
                style={{ display: user.avatar ? 'none' : 'flex' }} // Mặc định ẩn nếu có avatar
            >
                <span className="text-xl font-bold text-gray-300">
                    {user.username ? user.username.charAt(0).toUpperCase() : "U"}
                </span>
            </div>

            {/* Chấm xanh Online (Trang trí) */}
            <div className="absolute bottom-0 right-0 h-3.5 w-3.5 bg-green-500 border-2 border-[#1a1a1a] rounded-full"></div>
        </div>

        {/* --- PHẦN THÔNG TIN --- */}
        <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-0.5">
                <h4 className="text-white font-bold truncate text-lg tracking-wide transition-colors">
                    {user.username}
                </h4>
                
                {/* Badge Role (Admin/User) */}
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                    isAdmin 
                    ? "bg-red-500/20 text-red-400 border-red-500/30" 
                    : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                }`}>
                    {isAdmin ? "Admin" : "Member"}
                </span>
            </div>

            {/* Email (nếu có) */}
            <p className="text-xs text-gray-400 truncate mb-1">
                {user.email || "No email provided"}
            </p>
        </div>
    </div>
</div>

            {/* Nhóm các link điều hướng */}
            <div className="space-y-1">
    
    {/* --- CHỈ HIỆN VỚI ADMIN --- */}
    {isAdmin && (
    <>
        <MenuItem to="/admin" icon={Crown} label="Bảng điều khiển Admin" onClick={() => setIsOpen(false)} />
        <MenuItem to="/channel" icon={UserCog} label="Kênh TV Admin" onClick={() => setIsOpen(false)} />
        <MenuItem to="/adminss" icon={Tv} label="Quản lý thành viên" onClick={() => setIsOpen(false)} />
        <MenuItem to="/notification" icon={Bell} label="Thông Báo User" onClick={() => setIsOpen(false)} />
        <MenuItem to="/addmovie" icon={SquarePlus } label="Admin Thêm Phim Mới" onClick={() => setIsOpen(false)} />
        <MenuItem to="/addtrailer" icon={SquarePlus} label="Admin Thêm Trailer Mới" onClick={() => setIsOpen(false)} />
        <MenuItem to="/xoa" icon={Trash2 } label="Admin Xóa Phim" onClick={() => setIsOpen(false)} />
        
        <div className="h-px bg-white/10 my-1 mx-2" />
    </>
    )}
    {/* ------------------------- */}

    {/* 👇 SỬA Ở ĐÂY: Chỉ hiện "Tài khoản" nếu KHÔNG PHẢI là Google User */}
    {!isGoogleUser && (
        <MenuItem to="/account" icon={User} label="Tài khoản" onClick={() => setIsOpen(false)} />
    )}

    <MenuItem to="/watchlater" icon={ListVideo } label="Danh sách đã lưu" onClick={() => setIsOpen(false)} />
    <MenuItem to="/history" icon={History } label="Lịch sử xem" onClick={() => setIsOpen(false)} />
    <MenuItem to="/help" icon={HelpCircle } label="Trung tâm trợ giúp" onClick={() => setIsOpen(false)} />
</div>
            {/* Đường kẻ phân cách mờ */}
            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-3 mx-2" />
            {/* Nút Đăng xuất */}
            <button
              onClick={() => {
                logout();
                setIsOpen(false);
                navigate("/home");
              }}
              className="group w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-400 hover:text-white hover:bg-red-600/10 rounded-xl transition-all duration-200"
            >
              <div className="p-2 bg-white/5 rounded-lg group-hover:bg-red-500/20 transition-colors">
                 <LogOut className="size-5 text-gray-500 group-hover:text-red-500 transition-colors" />
              </div>
              Đăng xuất
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Component phụ
// eslint-disable-next-line no-unused-vars
function MenuItem({ to, icon: Icon, label, onClick }) {
    return (
        <Link
            to={to}
            onClick={onClick}
            className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200"
        >
            <Icon className="size-5 text-gray-500 group-hover:text-red-500 transition-colors" />
            {label}
        </Link>
    )
}