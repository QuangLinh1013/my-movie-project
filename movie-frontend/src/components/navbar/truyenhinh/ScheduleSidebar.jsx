import React from "react";
import ChannelSelector from "./ChannelSelector";

export default function ScheduleSidebar({ 
  onChannelChange, 
  currentChannel, 
  channels = [] 
}) {
  return (
    // 1. relative: Để làm điểm neo cho thằng con absolute bên trong
    // 2. h-full: Để nó cao bằng cái khung 500px bên TV.js
    <div className="relative h-full w-full bg-[#111] border-l border-white/10">
      
      {/* 3. absolute inset-0: Ép khung này lấp đầy 100% diện tích, không hơn không kém */}
      <div className="absolute inset-0 flex flex-col">
        
        {/* HEADER (Cố định chiều cao) */}
        <div className="h-[50px] px-4 border-b border-white/10 bg-[#161616] flex items-center justify-between shrink-0">
          <h2 className="text-xs font-bold text-red-500 uppercase tracking-widest">
            Danh sách kênh
          </h2>
          <span className="text-[10px] font-bold text-black bg-white px-1.5 py-0.5 rounded">
            {channels.length}
          </span>
        </div>

        {/* BODY (Cuộn) */}
        {/* flex-1: Chiếm phần còn lại của chiều cao */}
        {/* overflow-y-auto: Chắc chắn sẽ cuộn */}
        <div className="flex-1 overflow-y-auto bg-black">
          
          {/* Style thanh cuộn màu trắng để dễ nhìn */}
          <style>{`
            ::-webkit-scrollbar { width: 6px; }
            ::-webkit-scrollbar-track { background: #111; }
            ::-webkit-scrollbar-thumb { background: #555; border-radius: 3px; }
            ::-webkit-scrollbar-thumb:hover { background: #fff; }
          `}</style>

          <ChannelSelector 
            channels={channels}
            currentValue={currentChannel}
            onChange={onChannelChange}
          />
        </div>

      </div>
    </div>
  );
}