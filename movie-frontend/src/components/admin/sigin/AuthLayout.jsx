// components/AuthLayout.jsx
import React from "react";
import { GalleryVerticalEnd } from "lucide-react";

export default function AuthLayout({ children, title = "Movie App" }) {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-neutral-950 overflow-hidden antialiased text-white">
      {/* --- BACKGROUND DÙNG CHUNG --- */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/ad.png"
          alt="Background"
          // Class -translate-y-10 để đẩy ảnh lên như bạn muốn
          className="w-full h-full object-cover scale-100 pointer-events-none -translate-y-17"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/40 to-black/90" />
      </div>

      {/* --- KHỐI KÍNH MỜ DÙNG CHUNG --- */}
      <div className="relative z-10 w-full max-w-md mx-4 p-8">
        <div className="flex flex-col items-center bg-black/30 backdrop-blur-xl rounded-3xl shadow-2xl shadow-black/50 border border-white/10 p-10">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3 mb-6">
            <svg
              width="2.25em"
              height="2.25em"
              viewBox="0 0 64 64"
              role="img"
              aria-label="Movie M logo"
              xmlns="http://www.w3.org/2000/svg"
              className="text-red-600"
            >
              {/* Solid red rounded 'M' */}
              <path
                d="M8 8 C12 8 16 20 20 32 L32 18 L44 32 C48 20 52 8 56 8 L56 56 L44 56 L44 36 L32 52 L20 36 L20 56 L8 56 Z"
                fill="#dc2626"
              />

              {/* Film perforations (white) */}
              <g fill="#ffffff" fillOpacity="0.18">
                <circle cx="12" cy="18" r="1.6" />
                <circle cx="12" cy="26" r="1.6" />
                <circle cx="12" cy="34" r="1.6" />
                <circle cx="12" cy="42" r="1.6" />

                <circle cx="52" cy="18" r="1.6" />
                <circle cx="52" cy="26" r="1.6" />
                <circle cx="52" cy="34" r="1.6" />
                <circle cx="52" cy="42" r="1.6" />
              </g>

              {/* Subtle inner highlight */}
              <path
                d="M14 10 C18 22 22 28 32 18"
                stroke="#ffffff"
                strokeOpacity="0.08"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            </svg>

            <span className="text-2xl font-bold tracking-tight text-white/90">
              {title}
            </span>
          </div>

          {/* CHỖ NÀY SẼ HIỂN THỊ FORM LOGIN HOẶC REGISTER */}
          <div className="w-full">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}