// src/components/navbar/truyenhinh/TVChannelNav.jsx

import React from 'react';

// Sửa props nhận vào: thêm `categories` và `activeKey`
const TVChannelNav = ({ 
  categories = [], // Nhận danh sách từ API
  activeKey = 'ALL', 
  onChange 
}) => {
  
  // Nếu API chưa kịp tải, dùng danh sách mặc định tạm
  const displayCategories = categories.length > 0 
    ? [{ key: 'ALL', label: 'Tất cả' }, ...categories] 
    : [{ key: 'ALL', label: 'Đang tải...' }];

  return (
    <div className="bg-black text-white px-4 pt-4 pb-2 border-t border-gray-900 shadow-xl">
      <div className="flex space-x-6 overflow-x-scroll pb-2 whitespace-nowrap custom-scrollbar">
        {displayCategories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => onChange && onChange(cat.key)}
            className={`
              font-semibold text-sm py-2 px-3 rounded-md transition duration-200 whitespace-nowrap
              ${
                cat.key === activeKey
                  ? 'bg-gradient-to-r from-red-700 to-red-600 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white hover:bg-gray-800'
              }
            `}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TVChannelNav;