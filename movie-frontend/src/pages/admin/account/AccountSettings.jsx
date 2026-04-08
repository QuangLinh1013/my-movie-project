import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings } from 'lucide-react';
import axios from 'axios'; 
import Navbar from '../../../components/navbar/Navbar.jsx';
import Sidebar from './component/Sidebar.jsx';
import ProfileTab from './component/ProfileTab.jsx';
import { useAuth } from '../../../components/admin/sigin/AuthContext.jsx'; 
import { toast } from '../../../components/ui/toast.jsx';

// Danh sách ảnh hoạt hình (Chỉ dùng cho User thường)
const AVAILABLE_AVATARS = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_g_7YVzERozXI_mfnbSPkggiXqlljwtCQXw&s", 
  "https://www.svgrepo.com/show/384670/account-avatar-profile-user.svg", 
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY9N3Hng9Da_hZTn74gVAkExrtXz197icb9w&s", 
  "https://www.clipartmax.com/png/small/293-2931307_account-avatar-male-man-person-profile-icon-profile-icons.png"
];

const AccountSettings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const navigate = useNavigate();
  const { user: authUser, logout, loading, setUser } = useAuth();
  
  const [previewAvatar, setPreviewAvatar] = useState(null);
  const [googleAvatar, setGoogleAvatar] = useState(null);

  // --- LOGIC XÁC ĐỊNH ẢNH GOOGLE ---
  useEffect(() => {
    if (authUser && authUser.id) {
        const storageKey = `google_avatar_user_${authUser.id}`;
        const storedGoogleUrl = localStorage.getItem(storageKey);
        
        // 1. Nếu trong LocalStorage đã lưu link Google của user này -> Lấy ra dùng
        if (storedGoogleUrl) {
            setGoogleAvatar(storedGoogleUrl);
        } 
        // 2. Nếu chưa có, nhưng avatar hiện tại chính là link Google -> Lưu lại ngay
        else if (authUser.avatar && authUser.avatar.includes('googleusercontent.com')) {
            localStorage.setItem(storageKey, authUser.avatar);
            setGoogleAvatar(authUser.avatar);
        } else {
            // Không phải Google
            setGoogleAvatar(null);
        }
    }
  }, [authUser]);

  // Cleanup blob url để tránh tràn bộ nhớ
  useEffect(() => {
    return () => {
      if (previewAvatar && typeof previewAvatar === 'string' && previewAvatar.startsWith('blob:')) {
        URL.revokeObjectURL(previewAvatar);
      }
    };
  }, [previewAvatar]);

  // Redirect nếu chưa login
  useEffect(() => {
    if (!loading && !authUser) {
      navigate('/login');
    }
  }, [authUser, loading, navigate]);

  const handleUpdateProfile = async (newAvatarUrl) => {
    try {
        const response = await axios.put(
            'http://localhost:8080/users/update-avatar', 
            { avatar: newAvatarUrl }, 
            { withCredentials: true } 
        );

        if (response.status === 200) {
            const updatedUser = { ...authUser, avatar: newAvatarUrl };
            if (setUser) setUser(updatedUser);
            localStorage.setItem('user', JSON.stringify(updatedUser)); 
            
            toast("Đã cập nhật ảnh thành công!");
        } 
    } catch (error) {
        console.error("Lỗi:", error);
        toast("Có lỗi xảy ra khi cập nhật.");
    }
  };

  if (loading) return <div className="min-h-screen bg-[#0f0f0f] text-white">Loading...</div>;
  if (!authUser) return null;

  const handleLogout = () => {
    localStorage.removeItem('user');
    logout();
    navigate('/login');
  };

  const userData = {
    name: authUser?.username || "Người dùng",
    email: authUser?.email || "Chưa Cập Nhật", 
    phone: authUser?.phone || "Chưa Cập Nhật",
    dob: authUser?.dob || "Chưa Cập Nhật",
    // Nếu có ảnh preview thì hiện preview, nếu không lấy ảnh user, nếu user không có ảnh lấy ảnh mặc định
    avatar: previewAvatar || authUser?.avatar || AVAILABLE_AVATARS[0],
    isVip: true, 
    vipExpiry: "Chưa Cập Nhật"
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white p-4 md:p-25 font-sans -ml-120">
      <div className="max-w-5xl mx-auto">
        <Navbar />
          
        {/* Header Mobile */}
        <div className="md:hidden flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Tài khoản</h1>
          <img src={userData.avatar} alt="Avatar" className="w-10 h-10 rounded-full border border-white/20 object-cover" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <Sidebar 
            userData={userData}
            authUser={authUser}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            handleLogout={handleLogout}
          />

          <div className="md:col-span-9 ">
            {activeTab === 'profile' && (
              <ProfileTab 
                userData={userData} 
                setPreviewAvatar={setPreviewAvatar} 
                
                // 👇 THAY ĐỔI Ở ĐÂY:
                // Nếu có googleAvatar (là User Google) -> Truyền mảng rỗng [] để ẩn 4 ảnh hoạt hình
                // Nếu không phải Google -> Truyền AVAILABLE_AVATARS bình thường
                availableAvatars={googleAvatar ? [] : AVAILABLE_AVATARS}

                onSave={handleUpdateProfile}
                previewAvatar={previewAvatar}
                googleAvatar={googleAvatar} 
              />
            )}
            
            {activeTab !== 'profile' && (
              <div className="flex flex-col items-center justify-center h-96 bg-[#1a1a1a] rounded-3xl border border-white/5 text-gray-500">
                  <Settings size={48} className="mb-4 opacity-50" />
                  <p>Nội dung đang được cập nhật...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;