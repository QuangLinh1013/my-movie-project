import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode } from "swiper/modules";
import "swiper/css"; 
import "swiper/css/navigation"; 
import "swiper/css/free-mode";
import { ChevronRight } from "lucide-react";

// Import các file cũ của bạn (Giữ nguyên)
import HoverCard1 from "./HoverCard1";
import AllMoviesModal1 from "./AllMoviesModal1.jsx";

// Import Context
import { useMovies } from "./MovieContext"; // Kiểm tra lại đường dẫn nếu cần

// --- SỬA ĐỔI 1: Nhận props (category, title) ---
export default function MovieSlider({ category, title }) {
  const [hoveredSlideIndex, setHoveredSlideIndex] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const { movies } = useMovies(); 

  // --- SỬA ĐỔI 2: Logic lọc phim theo thể loại ---
  // Nếu category được truyền vào, lọc theo nó. Nếu không, lấy tất cả.
  const filteredMovies = category 
    ? movies.filter(movie => movie.genre === category)
    : movies;

  // Nếu không có phim nào thuộc thể loại này thì KHÔNG hiển thị cả hàng (tránh hàng trống)
  if (filteredMovies.length === 0) return null;

  return (
    <div className="w-full py-4 px-20">
      {/* Header */}
      <div className="flex items-center mb-6 group">
        <h2 className="text-2xl -ml-10 font-bold text-white whitespace-nowrap  drop-shadow-lg cursor-pointer transition-all duration-300">
          {/* --- SỬA ĐỔI 3: Hiển thị title động --- */}
          {title || ""}
        </h2>
        
        <button
          onClick={() => setModalOpen(true)}
          className="ml-4 text-blue-300 text-base font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-500 ease-in-out"
        >
          <span>Xem tất cả</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Slider */}
      <Swiper
      
        slidesPerView={8}
        spaceBetween={0}
        slidesPerGroup={3}
        freeMode={{ enabled: true }}
        navigation={true}
        grabCursor={true}
        modules={[Navigation, FreeMode]}
        className="mySwiper !overflow-visible"
      >
        {/* --- SỬA ĐỔI 4: Map qua danh sách ĐÃ LỌC (filteredMovies) --- */}
        {filteredMovies.map((movie, index) => (
          <SwiperSlide key={movie.id || index} className={`!w-[192px] !overflow-visible ${hoveredSlideIndex === index ? 'z-50' : 'z-auto'}`}>
            <HoverCard1 
              movie={movie} 
              onHoverChange={(isHovering) => {
                setHoveredSlideIndex(isHovering ? index : null);
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* --- SỬA ĐỔI 5: Modal cũng chỉ nhận danh sách ĐÃ LỌC --- */}
       <AllMoviesModal1
        movies={filteredMovies} 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        categoryTitle={title} // (Tuỳ chọn) Bạn có thể truyền thêm title vào modal để hiển thị
      />
    </div>
  );
}