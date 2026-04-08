// src/components/navbar/truyenhinh/TVChannelGrid.jsx
import React from 'react';
import ChannelCard from './ChannelCard';

// Component nhận dữ liệu động từ cha
const TVChannelGrid = ({ 
  channels = [],       // 1. Nhận danh sách kênh từ API (mảng)
  filterKey = 'ALL',   // 2. Nhận từ khóa lọc (VTV, HTV...)
  onSelectChannel      // 3. Nhận hàm xử lý khi người dùng bấm vào kênh
}) => {

  // Logic lọc kênh dựa trên filterKey và thuộc tính `network` của kênh
  const filtered = channels.filter((ch) => {
    // Nếu chọn "Tất cả" hoặc key rỗng thì lấy hết
    if (!filterKey || filterKey === 'ALL') return true;
    
    // So sánh network của kênh (từ DB) với key đang chọn
    // Ví dụ: ch.network = 'VTV' so với filterKey = 'VTV'
    return ch.network === filterKey;
  });

  return (
    <section className="p-4 bg-black min-h-[300px]">
      {/* Hiển thị thông báo nếu không có kênh nào */}
      {filtered.length === 0 ? (
        <div className="text-gray-500 text-center mt-10 italic">
          Không tìm thấy kênh nào trong danh mục này.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {filtered.map((channel) => (
            // Thêm div bọc ngoài để xử lý sự kiện Click
            <div 
              key={channel.id} 
              onClick={() => onSelectChannel && onSelectChannel(channel)}
              className="cursor-pointer transition-transform hover:scale-105"
            >
              <ChannelCard
                channelName={channel.name}
                // Dữ liệu từ API trả về thường là link full (http...) hoặc null
                // Bạn có thể sửa logic này tùy theo dữ liệu thực tế:
                logoUrl={channel.logo || channel.logo_url || '/images/default-channel.png'} 
                // Mặc định false nếu DB chưa có trường này
                hasHistory={channel.hasHistory || false} 
                network={channel.network}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default TVChannelGrid;