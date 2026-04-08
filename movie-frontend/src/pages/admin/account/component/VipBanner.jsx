import React from 'react';
import { Crown } from 'lucide-react';

const VipBanner = ({ userData }) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-yellow-600 via-yellow-500 to-yellow-200 p-6 md:p-8 shadow-xl">
      <div className="absolute top-0 right-0 p-32 bg-white/20 blur-3xl rounded-full -mr-16 -mt-16"></div>
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2 text-black/70 font-bold uppercase tracking-wider text-sm">
            <Crown size={18} fill="currentColor" />
            Gói Cao Cấp
          </div>
          <h2 className="text-3xl font-bold text-black mb-1">Premium Member</h2>
          <p className="text-black/80 font-medium">Hạn sử dụng: {userData.vipExpiry}</p>
        </div>
        <button className="px-6 py-2.5 bg-black/80 hover:bg-black text-yellow-400 font-bold rounded-full transition-transform active:scale-95 shadow-lg border border-yellow-400/30">
          Gia hạn ngay
        </button>
      </div>
    </div>
  );
};

export default VipBanner;