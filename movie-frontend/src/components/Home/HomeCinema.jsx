import React from 'react';
import { Search, Play, Plus, Ticket } from 'lucide-react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay } from 'swiper/modules';

const HomeCinema = () => {
  // Data giả lập cho phim đang chiếu
  const currentMovie = {
    title: "THE LITTLE MERMAID",
    year: "2023",
    age: "12+",
    duration: "2h 14min",
    genre: "Romance",
    description: "Nàng tiên cá Ariel, vì muốn khám phá thế giới con người và theo đuổi tình yêu, đã chấp nhận đánh đổi giọng hát để có đôi chân, dẫn đến những hệ quả khôn lường.",
    releaseDate: "ON 27TH SEPTEMBER",
    backgroundImage: "https://image.tmdb.org/t/p/original/cnqarkmIVgvjZrRX360ScL47f6l.jpg" // Ảnh Little Mermaid
  };

  // List phim ở slider dưới đáy
  const upcomingMovies = [
    { title: "Beautiful Disaster", img: "https://image.tmdb.org/t/p/w500/bBS3Oq0j7a66eH6u9W5pXp7JqF.jpg" },
    { title: "The Pope's Exorcist", img: "https://image.tmdb.org/t/p/w500/gNp4DfNOqSBh9rE00l84tT7Iq5y.jpg" },
    { title: "Peter Pan & Wendy", img: "https://image.tmdb.org/t/p/w500/9NXAlFEE7WDssbXSMgdacsUD58Y.jpg" },
    { title: "Evil Dead Rise", img: "https://image.tmdb.org/t/p/w500/5ik4ATKmN4MeEX1n46g8W0DA5LX.jpg" },
    { title: "The Mother", img: "https://image.tmdb.org/t/p/w500/vnRthEZz16Q9VWDr5mp19RGrS1h.jpg" },
    { title: "Meg 2", img: "https://image.tmdb.org/t/p/w500/FQHtUF2zc8ldtAaD5us0ovVMSd.jpg" },
  ];

  return (
    <div className="relative w-full h-screen bg-black text-white overflow-hidden font-sans">
      
      {/* --- 1. BACKGROUND IMAGE & OVERLAY --- */}
      <div className="absolute inset-0 z-0">
        <img 
          src={currentMovie.backgroundImage} 
          alt="Hero Background" 
          className="w-full h-full object-cover opacity-80"
        />
        {/* Gradient che mờ để chữ dễ đọc hơn */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </div>

      {/* --- 2. NAVBAR --- */}
      <nav className="relative z-50 flex items-center justify-between px-10 py-6">
        {/* Logo */}
        <div className="text-3xl font-black tracking-wider italic text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
          CINEMA
        </div>

        {/* Menu Center */}
        <div className="hidden md:flex items-center gap-10 text-sm font-bold tracking-widest text-gray-300">
          <a href="#" className="hover:text-red-500 transition-colors">HOME</a>
          <a href="#" className="hover:text-red-500 transition-colors">SCHEDULE</a>
          <a href="#" className="hover:text-red-500 transition-colors">TREND</a>
          <a href="#" className="hover:text-red-500 transition-colors">BLOG</a>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-6">
          <div className="relative hidden md:block group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-white" />
            <input 
              type="text" 
              placeholder="Search" 
              className="bg-white/10 border border-white/20 rounded-full pl-10 pr-4 py-1.5 text-sm focus:outline-none focus:border-red-500 focus:bg-black/50 transition-all w-32 focus:w-64"
            />
          </div>
          <button className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-6 py-2 rounded-sm transition-transform hover:scale-105">
            SIGN IN
          </button>
        </div>
      </nav>

      {/* --- 3. HERO CONTENT --- */}
      <div className="relative z-40 px-10 h-[calc(100vh-80px)] flex flex-col justify-center pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          
          {/* Cột Trái: Thông tin phim */}
          <div className="space-y-6 max-w-2xl">
             {/* Logo/Tên phim */}
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-yellow-600 drop-shadow-lg">
              {currentMovie.title}
            </h1>

            {/* Meta Data */}
            <div className="flex items-center gap-4 text-sm md:text-base text-gray-300 font-medium">
              <span>{currentMovie.year}</span>
              <span className="px-2 py-0.5 bg-red-600 text-white text-xs font-bold rounded">{currentMovie.age}</span>
              <span>{currentMovie.duration}</span>
              <span className="text-yellow-400">{currentMovie.genre}</span>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-lg line-clamp-3 md:line-clamp-none">
              {currentMovie.description}
            </p>

            {/* Buttons */}
            <div className="flex items-center gap-4 pt-4">
              <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-sm font-bold hover:bg-gray-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.4)]">
                <Ticket className="w-5 h-5" />
                <span>BOOK</span>
              </button>
              <button className="flex items-center gap-2 bg-red-600/90 text-white px-6 py-3 rounded-sm font-bold hover:bg-red-700 transition-all border border-red-500">
                <Plus className="w-5 h-5" />
                <span>MY LIST</span>
              </button>
            </div>
          </div>

          {/* Cột Phải: Ngày chiếu & Trailer */}
          <div className="hidden lg:flex flex-col items-end justify-center text-right space-y-4">
             {/* Text hiệu ứng neon mờ */}
            <div className="text-5xl font-black text-transparent stroke-text tracking-tighter opacity-80" 
                 style={{ WebkitTextStroke: "1px rgba(255,255,255,0.5)" }}>
              ON 27TH
            </div>
            <div className="text-6xl font-black text-white tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
              SEPTEMBER
            </div>
            
            <div className="flex items-center gap-3 mt-4 group cursor-pointer">
              <div className="w-14 h-14 rounded-full border-2 border-red-500 flex items-center justify-center bg-black/50 group-hover:bg-red-600 transition-colors">
                 <Play className="w-6 h-6 text-white fill-white ml-1" />
              </div>
              <span className="text-red-500 font-bold tracking-widest text-sm group-hover:text-white transition-colors">WATCH TRAILER</span>
            </div>
          </div>
        </div>
      </div>

      {/* --- 4. BOTTOM CAROUSEL (SLIDER) --- */}
      <div className="absolute bottom-0 left-0 w-full z-50 bg-gradient-to-t from-black via-black/80 to-transparent pt-12 pb-6 px-10">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={2}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
            1280: { slidesPerView: 6 },
          }}
          className="w-full"
        >
          {upcomingMovies.map((movie, idx) => (
            <SwiperSlide key={idx} className="group cursor-pointer">
               <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-white/20 transition-transform duration-300 group-hover:-translate-y-4 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                  <img src={movie.img} alt={movie.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  
                  {/* Hover Overlay trên card nhỏ */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                     <h4 className="text-white text-xs font-bold truncate">{movie.title}</h4>
                     <p className="text-gray-400 text-[10px]">Coming soon</p>
                  </div>
               </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

    </div>
  );
};

export default HomeCinema;