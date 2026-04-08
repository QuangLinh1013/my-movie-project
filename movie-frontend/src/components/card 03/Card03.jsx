import React from "react";
import { Play, Info, Star } from "lucide-react";
import { Heart, Bookmark, List } from "lucide-react";
function RatingStars({
  rating,
  colorBase = "blue", // Prop mới để truyền màu (ví dụ: "blue", "yellow", "red")
  className = "",
  starClassName = "",
}) {
  const stars = [];

  // Map colorBase to explicit Tailwind classes to avoid JIT purge of dynamic classes
  const colorMap = {
    blue: 'text-blue-500',
    yellow: 'text-yellow-400',
    red: 'text-red-500',
    green: 'text-green-500',
    purple: 'text-purple-500',
  };
  const colorClass = colorMap[colorBase] || 'text-blue-500';
  const emptyClass = 'text-gray-400';

  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      // filled star: set fill to currentColor so it shows as solid
      stars.push(
        <Star
          key={i}
          fill="currentColor"
          className={`w-3 h-3 ${colorClass} ${starClassName}`}
        />
      );
    } else if (i - rating < 1) {
      // nửa sao
      stars.push(
        <div key={i} className={`w-3 h-3 relative ${starClassName}`}>
          <Star className={`absolute w-3 h-3 ${emptyClass}`} /> {/* outline */}
          <div className="absolute overflow-hidden top-0 left-0 w-1.5 h-3">
            <Star fill="currentColor" className={`w-3 h-3 ${colorClass}`} /> {/* filled portion */}
          </div>
        </div>
      );
    } else {
      // rỗng
      stars.push(
        <Star
          key={i}
          className={`w-3 h-3 ${emptyClass} ${starClassName}`}
        />
      );
    }
  }

  return <div className={`flex items-center gap-0.5 ${className}`}>{stars}</div>;
}

export default function MovieCard({ movie, colorBase = "blue"  }) {
  return (
    <div
      className="movie-card relative text-white rounded-xl overflow-hidden shadow-xl"
      style={{
        "--transition-duration": "700ms",
        height: "min(21em, 90vh)",
        aspectRatio: "16 / 9",
        maxWidth: "90vw",
        transition: "transform var(--transition-duration)",
      }}
    >
      {/* Ảnh */}
      <img
        src={movie.image}
        alt={movie.title}
        className="w-full h-full object-cover transition-transform"
        style={{
          transitionDuration: "var(--transition-duration)",
        }}
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-overlay"
        style={{
          background:
            "radial-gradient(circle at 80% -150%, transparent 60%, rgba(0,0,0,0.5))",
          transition: "box-shadow var(--transition-duration)",
        }}
      />
      {/* Nội dung */}
      <div
        className="content absolute z-10"
        style={{
          bottom: "min(2.5em, 6vmin)",
          left: "min(3em, 8vmin)",
          right: "min(3em, 8vmin)",
          transition: "transform var(--transition-duration) ease-in-out",
        }}
      >
        <h1 className="text-2xl font-bold font-serif mt-4">{movie.title}</h1>
        
        <div className="infos flex gap-2 text-sm font-semibold text-gray-200">
           {movie.rating && <RatingStars  rating={movie.rating} 
            className="ml-8 mt-1 scale-200 mr-10"
            colorBase={colorBase}
           />}
         
           <span className="text-xl mt-1 font-semibold">•</span>
          <span className="text-xl mt-1 font-semibold">{movie.year}</span>
          <span className="text-xl mt-1 font-semibold">•</span>
          <span className="text-xl mt-1 font-semibold">{movie.duration}</span>
        </div>

        {/* Mô tả */}
        <p
          className="synopsis mt-2 text-sm opacity-0 font-serif"
          style={{
            lineHeight: "1.4",
            transitionDelay: "calc(var(--transition-duration) / 8)",
            transitionProperty: "opacity, transform",
            transitionDuration: "calc(var(--transition-duration) / 2)",
            transform: "translateY(1em)",
          }}
        >
          {movie.synopsis}
        </p>

        {/* Icon */}
        <div className="icons flex gap-3 mt-3">
          {/* Thay thế mảng này */}
          {[<Heart />, <Bookmark />, <List />].map((Icon, idx) => (
            <div
              key={idx}
              style={{
                // (Giữ nguyên style cũ của bạn)
                transitionProperty: "opacity, transform",
                transitionDuration: "calc(var(--transition-duration) / 2)",
                transitionDelay: `calc(var(--transition-duration) / ${
                  1.8 - idx * 0.2
                })`,
                opacity: "var(--icon-opacity, 0)",
                transform: "var(--icon-transform, translateY(1em))",
              }}
            >
              {Icon}
            </div>
          ))}
        </div>
      </div>

      {/* Hover logic */}
      <style>{`
        .movie-card:hover {
          transform: scale(1.10);
        }
        .movie-card:hover img {
          transform: scale(1.03);
        }
        .movie-card:hover .synopsis {
          opacity: 1 !important;
          transform: translateY(0) !important;
          transition-duration: var(--transition-duration) !important;
          transition-delay: calc(var(--transition-duration) / 3) !important;
        }
        .movie-card:hover .icons > div {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        .movie-card:not(:hover) .content {
          transform: translateY(calc(100% - 4.5em));
        }
      `}</style>
    </div>
  );
}
