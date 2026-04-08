// src/components/TV/ChannelCard.jsx
import React from 'react';

const ChannelCard = ({logoUrl, channelName,  }) => {
  return (
    <div 
      className="relative p-2 bg-white  cursor-pointer transform transition duration-300 hover:scale-[1.00] hover:bg-gray-300 border border-gray-800"
    >
      {/* 1. Logo Kênh */}
      <div className="flex items-center justify-center h-full">
        {/* Giả định logo là chữ, bạn có thể thay thế bằng <img> */}
        <div className="text-3xl font-extrabold text-white py-6">
          
        </div>
        <img src={logoUrl} alt={channelName} className="h-30 w-40 object-contain" />
      </div>

      {/* 2. Biểu tượng Lịch sử/Xem lại (góc trên bên phải) */}
      
      
      
      
    </div>
  );
};

export default ChannelCard;