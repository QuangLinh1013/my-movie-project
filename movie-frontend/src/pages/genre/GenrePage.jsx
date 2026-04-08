import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Home, PlayCircle } from 'lucide-react';

import NavBar from '@/components/navbar/NavBar';
import Footer from '@/components/footer/Footer';
import SlideMovie1 from '@/components/card 01/Slidemovie1.jsx';
import Slider from '@/components/navbar/phimchieurap/Slider.jsx';

export default function GenrePage() {
  const params = useParams();
  // Xử lý logic tên thể loại
  const raw = params.id || params.name || '';
  const genreName = decodeURIComponent(raw).replace(/-/g, ' ');

  // Scroll lên đầu trang khi đổi thể loại
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [genreName]);

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white font-sans">
      <NavBar />

      {/* Main Content
          pt-24: Padding top để nội dung không bị NavBar che mất (giả sử Navbar cao khoảng 80px)
      */}
      <main className="pt-24 pb-16">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* --- 1. HEADER NHỎ GỌN (Giống Clip TV) --- */}
          <div className="mb-8">
            {/* Breadcrumb: Trang chủ > Thể loại */}
            <nav className="flex items-center gap-2 text-xs md:text-sm text-gray-400 mb-2">
              <Link to="/" className="hover:text-red-500 transition-colors flex items-center gap-1">
                <Home size={14} /> Trang chủ
              </Link>
              <ChevronRight size={14} />
              <span className="text-gray-200 font-medium">Thể loại</span>
              <ChevronRight size={14} />
              <span className="text-red-500 font-semibold whitespace-nowrap uppercase">{genreName}</span>
            </nav>

            {/* Tiêu đề + Đường gạch đỏ trang trí */}
            <div className="flex items-center justify-between border-b border-gray-800 pb-4">
                <div className="flex items-center gap-3">
                    <div className="w-1 h-8 bg-red-600 rounded-sm"></div> {/* Thanh gạch đỏ bên trái */}
                    <h1 className="text-2xl md:text-3xl whitespace-nowrap font-bold uppercase tracking-wide text-white">
                    Phim {genreName}
                    </h1>
                </div>
                
                {/* (Optional) Nút lọc hoặc label phụ */}
                <div className="hidden md:flex items-center text-sm text-gray-500 gap-1">
                    <PlayCircle size={16} />
                    <span>Tuyển tập phim hay nhất</span>
                </div>
            </div>
          </div>

          {/* --- 2. MOVIE LIST / SLIDER --- */}
          {/* Hiển thị trực tiếp, không bọc trong khung Card để tạo cảm giác vô tận */}
          <div className="min-h-[300px]">
            <SlideMovie1 
                category={genreName} 
                // Truyền title rỗng để SlideMovie1 không tự render title nữa (vì ta đã render title đẹp ở trên rồi)
                title="Danh sách phim nổi bật" 
            />
            <Slider 
                category={genreName} 
                // Truyền title rỗng để SlideMovie1 không tự render title nữa (vì ta đã render title đẹp ở trên rồi)
                title="Danh sách phim nổi bật" 
            />
          </div>
          
        </div>
      </main>
      <Footer />
    </div>
  );
}