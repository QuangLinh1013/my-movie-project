import React from 'react';
import { Mail, Phone, Facebook, Twitter, Instagram, Film, Tag, Layers, Gift, BookOpen, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

function AppFooter() {
  const companyInfo = {
    name: "MovieFlix",
    address: "Hồ Chí Minh, Việt Nam",
    phone: "1800-1234",
    email: "hotro@movieflix.vn",
  };

  return (
    // SỬA 1: Giảm padding px-6 xuống px-4 ở mobile cho rộng chỗ
    <footer className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-gray-200 py-10 px-4 sm:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Layout Grid chính */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 items-start">

          {/* 1. Logo & Mô tả */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <svg
                width="3em"
                height="3em"
                viewBox="0 0 64 64"
                role="img"
                aria-label="Movie M logo"
                xmlns="http://www.w3.org/2000/svg"
                className="text-red-600 flex-shrink-0" // Thêm flex-shrink-0 để logo ko bị bóp méo
              >
                 <path d="M8 8 C12 8 16 20 20 32 L32 18 L44 32 C48 20 52 8 56 8 L56 56 L44 56 L44 36 L32 52 L20 36 L20 56 L8 56 Z" fill="#dc2626" />
                 <g fill="#ffffff" fillOpacity="0.18">
                    <circle cx="12" cy="18" r="1.6" /> <circle cx="12" cy="26" r="1.6" /> <circle cx="12" cy="34" r="1.6" /> <circle cx="12" cy="42" r="1.6" />
                    <circle cx="52" cy="18" r="1.6" /> <circle cx="52" cy="26" r="1.6" /> <circle cx="52" cy="34" r="1.6" /> <circle cx="52" cy="42" r="1.6" />
                 </g>
                 <path d="M14 10 C18 22 22 28 32 18" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            
              <div>
                <h3 className="text-xl font-semibold text-white">{companyInfo.name}</h3>
                <p className="text-sm text-gray-300 line-clamp-2">Xem phim chất lượng cao, cập nhật liên tục.</p>
              </div>
            </div>

            <p className="text-sm text-gray-400">{companyInfo.address}</p>

            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram].map((Icon, idx) => (
                 <a key={idx} href="#" className="text-gray-300 hover:text-white transition-colors bg-white/10 p-2 rounded-full">
                    <Icon size={18} />
                 </a>
              ))}
            </div>
          </div>

          {/* 2. Navigation Links */}
          <div className="flex flex-col md:items-center w-full">
            <h4 className="text-white font-semibold mb-3">Khám phá</h4>
            
            {/* SỬA 2: Luôn để 2 cột (grid-cols-2) để tiết kiệm chiều dọc, thêm gap-x-4 */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-300 w-full md:w-auto">
              
              {/* Cột 1 */}
              <ul className="space-y-2">
                <li>
                  <a href="#" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-800 hover:text-white transition whitespace-nowrap">
                    <span className="w-7 h-7 bg-gray-800 rounded-full flex items-center justify-center text-red-400 flex-shrink-0">
                      <Film size={14} />
                    </span>
                    <span>Phim mới</span>
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-800 hover:text-white transition whitespace-nowrap">
                    <span className="w-7 h-7 bg-gray-800 rounded-full flex items-center justify-center text-yellow-400 flex-shrink-0">
                      <Tag size={14} />
                    </span>
                    <span>Thể loại</span>
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-800 hover:text-white transition whitespace-nowrap">
                    <span className="w-7 h-7 bg-gray-800 rounded-full flex items-center justify-center text-green-400 flex-shrink-0">
                      <Layers size={14} />
                    </span>
                    <span>Bộ sưu tập</span>
                  </a>
                </li>
              </ul>

              {/* Cột 2 */}
              <ul className="space-y-2">
                <li>
                  <a href="#" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-800 hover:text-white transition whitespace-nowrap">
                    <span className="w-7 h-7 bg-gray-800 rounded-full flex items-center justify-center text-pink-400 flex-shrink-0">
                      <Gift size={14} />
                    </span>
                    <span>Khuyến mãi</span>
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-800 hover:text-white transition whitespace-nowrap">
                    <span className="w-7 h-7 bg-gray-800 rounded-full flex items-center justify-center text-indigo-400 flex-shrink-0">
                      <BookOpen size={14} />
                    </span>
                    <span>Hướng dẫn</span>
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-800 hover:text-white transition whitespace-nowrap">
                    <span className="w-7 h-7 bg-gray-800 rounded-full flex items-center justify-center text-blue-400 flex-shrink-0">
                      <HelpCircle size={14} />
                    </span>
                    <span>Liên hệ</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* 3. Contact & App Badges */}
          <div className="flex flex-col items-start md:items-end gap-4 w-full">
            
            {/* SỬA 3: Dùng flex-col cho mobile (nút xếp dọc), lên sm mới xếp ngang */}
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              {/* Nút 1: Phone */}
              <Button className="bg-red-800 hover:bg-red-700 text-white px-4 py-2 rounded-md flex items-center justify-center gap-2 w-full sm:w-auto transition-colors">
                <Phone size={16} />
                {companyInfo.phone}
              </Button>

              {/* Nút 2: Hỗ trợ */}
              <Button className="bg-transparent border border-red-700 text-white hover:bg-red-800 hover:border-red-800 px-4 py-2 rounded-md flex items-center justify-center gap-2 w-full sm:w-auto transition-colors">
                <Mail size={16} />
                HỖ TRỢ
              </Button>
            </div>

            <div className="text-sm text-gray-300 text-left md:text-right w-full">
              <div>Email: <a href={`mailto:${companyInfo.email}`} className="text-blue-400 hover:underline break-all">{companyInfo.email}</a></div>
              <div className="mt-2 text-gray-400">© {new Date().getFullYear()} {companyInfo.name}.</div>
            </div>

            {/* SỬA 4: Thêm flex-wrap để ảnh không bị bóp méo */}
            <div className="flex flex-wrap gap-3 mt-2">
              <a href="#" className="inline-block hover:opacity-80 transition">
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-9 w-auto" />
              </a>
              <a href="#" className="inline-block hover:opacity-80 transition">
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-9 w-auto" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom legal */}
        <div className="mt-8 pt-6 border-t border-gray-800 text-xs text-gray-500">
          <div className="flex flex-col md:flex-row md:justify-between gap-3 text-center md:text-left">
            <div>{companyInfo.address} • MovieFlix Inc.</div>
            <div className="flex flex-wrap justify-center md:justify-end gap-x-4 gap-y-1">
                <span className="cursor-pointer hover:text-gray-300">Chính sách bảo mật</span>
                <span className="cursor-pointer hover:text-gray-300">Điều khoản sử dụng</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default AppFooter;