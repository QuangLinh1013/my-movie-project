import React, {  } from 'react';

// --- 1. TÁCH RA COMPONENT CON & DÙNG MEMO ---
// React.memo giúp component này CHỈ render lại khi props thay đổi
const ChannelItem = React.memo(({ channel, isActive, index, onClick }) => {
  return (
    <button
      onClick={() => onClick(channel)}
      className={`
        /* Layout & Animation */
        group w-full text-left px-4 py-3 mb-2 text-sm rounded-md transition-all duration-200
        flex items-center justify-between border select-none
        
        /* Màu sắc & Viền */
        ${isActive 
          ? "border-red-600 bg-neutral-900 text-white font-bold shadow-[0_0_10px_rgba(220,38,38,0.2)]" 
          : "border-transparent bg-transparent text-neutral-400 hover:border-red-600 hover:bg-neutral-900 hover:text-white"
        }
      `}
    >
      <div className="flex items-center gap-4 min-w-0">
        <span className={`text-xs font-mono font-bold transition-colors ${isActive ? 'text-red-500' : 'text-neutral-600 group-hover:text-red-500'}`}>
          {(index + 1).toString().padStart(2, '0')}
        </span>
        <span className="truncate font-medium text-white">{channel.name}</span>
      </div>

      {isActive && (
          <div className="flex gap-0.5 items-end h-3 ml-3 shrink-0">
            <span className="w-0.5 h-full bg-red-600 animate-[bounce_1s_infinite]"></span>
            <span className="w-0.5 h-2/3 bg-red-600 animate-[bounce_1.2s_infinite] delay-75"></span>
            <span className="w-0.5 h-1/2 bg-red-600 animate-[bounce_0.8s_infinite] delay-150"></span>
          </div>
      )}
    </button>
  );
}, (prevProps, nextProps) => {
  // Hàm so sánh tùy chỉnh: Chỉ render lại nếu trạng thái Active thay đổi hoặc tên kênh thay đổi
  return prevProps.isActive === nextProps.isActive && prevProps.channel === nextProps.channel;
});


// --- 2. COMPONENT CHÍNH ---
export default function ChannelSelector({ channels = [], currentValue, onChange }) {
  
  if (channels.length === 0) {
    return <div className="p-8 text-xs text-neutral-600 text-center italic">Đang tải danh sách...</div>;
  }

  return (
    <div className="flex flex-col w-full px-2 py-2">
      {channels.map((channel, index) => {
        
        // Tính toán isActive ở ngoài này
        let isActive = false;
        if (currentValue) {
           if (channel.id && currentValue.id) isActive = channel.id === currentValue.id;
           else if (channel._id && currentValue._id) isActive = channel._id === currentValue._id;
           else isActive = channel.name === currentValue.name;
        }

        // Gọi Component con đã được Memo
        return (
          <ChannelItem 
            key={channel.id || channel._id || index}
            channel={channel}
            index={index}
            isActive={isActive}
            onClick={onChange}
          />
        );
      })}
    </div>
  );
}