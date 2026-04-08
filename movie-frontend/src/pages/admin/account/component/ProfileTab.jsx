import React, { useState } from 'react';

// Nhận thêm prop: googleAvatar
const ProfileTab = ({ userData, setPreviewAvatar, availableAvatars, onSave, previewAvatar, googleAvatar }) => {
  const [isSaving, setIsSaving] = useState(false);
  const [customUrl, setCustomUrl] = useState('');

  const handleSelectAvatar = (url) => {
    setPreviewAvatar(url);
    setCustomUrl('');
  };

  const handleCustomUrlChange = (e) => {
    const url = e.target.value;
    setCustomUrl(url);
    setPreviewAvatar(url);
  };

  const handleSaveClick = async () => {
    setIsSaving(true);
    const avatarToSave = previewAvatar || userData.avatar;
    window.location.reload();
    await onSave(avatarToSave);
    setIsSaving(false);
  };

  return (
    <div className="bg-[#1a1a1a] p-8 rounded-3xl border border-white/5">
      <h2 className="text-xl font-bold mb-6">Thông tin cá nhân</h2>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        
        {/* Cột Trái: Hiển thị Avatar Lớn */}
        <div className="flex flex-col items-center space-y-4">
          <div className="relative group">
            <img 
              // ✅ THÊM KEY: Để React biết khi nào reset trạng thái ảnh (quan trọng)
              key={previewAvatar || userData.avatar}

              // ✅ SỬA SRC: Ưu tiên ảnh xem trước (preview) để trải nghiệm mượt hơn
              src={previewAvatar || userData.avatar} 
              
              alt="Profile" 
              
              // ✅ CHỐNG VÒNG LẶP VÔ HẠN (Lỗi 429)
              onError={(e) => {
                e.target.onerror = null; // 1. Ngắt sự kiện ngay lập tức để không lặp lại
                // 2. Nếu lỗi, lấy ảnh hoạt hình đầu tiên làm ảnh thay thế
                e.target.src = availableAvatars?.[0] || "https://cdn-icons-png.flaticon.com/512/147/147144.png";
              }}
              
              className="w-32 h-32 rounded-full object-cover border-4 border-[#2a2a2a]"
            />
          </div>
        </div>

        {/* Cột Phải: Chọn ảnh */}
        <div className="flex-1 w-full">
            
            <h3 className="text-sm font-medium text-gray-400 mb-3">Chọn ảnh nhanh:</h3>
            <div className="flex gap-4 mb-6 flex-wrap">
                
                {/* 👇 1. HIỂN THỊ ẢNH GOOGLE (NẾU CÓ) */}
                {googleAvatar && (
                    <button
                        onClick={() => handleSelectAvatar(googleAvatar)}
                        type="button"
                        className={`relative w-14 h-14 rounded-full overflow-hidden border-2 transition-all 
                            ${(previewAvatar === googleAvatar || (!previewAvatar && userData.avatar === googleAvatar)) 
                                ? 'border-blue-500 scale-110' // Màu xanh đặc trưng Google
                                : 'border-transparent hover:border-white/50'}
                        `}
                        title="Ảnh Google gốc"
                    >
                        <img src={googleAvatar} referrerPolicy="no-referrer" alt="Google Avatar" className="w-full h-full object-cover" />
                       
                        <div className="absolute bottom-0 right-0 bg-white rounded-full w-4 h-4 flex items-center justify-center border border-gray-300">
                            <span className="text-[10px] font-bold text-blue-600">G</span>
                        </div>
                    </button>
                )}

                {/* 👇 2. HIỂN THỊ CÁC ẢNH CÓ SẴN (CARTOON) */}
                {availableAvatars && availableAvatars.map((imgUrl, index) => {
                    const isSelected = previewAvatar === imgUrl || (!previewAvatar && userData.avatar === imgUrl);
                    return (
                        <button
                            key={index}
                            onClick={() => handleSelectAvatar(imgUrl)}
                            type="button"
                            className={`w-14 h-14 rounded-full overflow-hidden border-2 transition-all 
                                ${isSelected ? 'border-red-500 scale-110' : 'border-transparent hover:border-white/50'}
                            `}
                        >
                            <img src={imgUrl} alt={`Avatar option ${index}`} className="w-full h-full object-cover" />
                        </button>
                    );
                })}
            </div>

            {/* Input dán link Google */}
            <div className="mb-6">
                <label className="text-gray-400 text-sm mb-2 block">Hoặc dán link ảnh tùy ý:</label>
                <input 
                    type="text" 
                    placeholder="https://..."
                    value={customUrl}
                    onChange={handleCustomUrlChange}
                    className="w-full bg-[#0f0f0f] border border-white/10 rounded-xl p-3 text-white text-sm focus:outline-none focus:border-red-500"
                />
            </div>
        </div>
      </div>
      
      {/* Nút lưu */}
      <div className="mt-8 flex justify-end">
          <button 
            onClick={handleSaveClick}
            disabled={isSaving}
            
            className={`px-6 py-2 rounded-xl font-medium transition-colors 
                ${isSaving ? 'bg-gray-700 text-gray-300' : 'bg-red-600 hover:bg-red-700 text-white'}`}
          >
            {isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}
          </button>
      </div>
    </div>
  );
};

export default ProfileTab;