import { useState, useEffect } from "react";

const banners = [
  "/images/banner4.png",
  "/images/banner5.png",
  "/images/banner3.png",
  "/images/banner6.png",
 
];

export default function SimpleSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[200px] mt-3 overflow-hidden group">
      <div
        className="flex h-full w-full transition-transform duration-400"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {banners.map((img, i) => (
          <div key={i} className="flex-none w-full h-full">
            <img src={img} alt={`banner-${i}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
      <button
        aria-label="Previous slide"
        onClick={() => setIndex((index - 1 + banners.length) % banners.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto bg-black/50 text-white p-3 rounded-full transition-opacity duration-200"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        aria-label="Next slide"
        onClick={() => setIndex((index + 1) % banners.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto bg-black/50 text-white p-3 rounded-full transition-opacity duration-200"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
