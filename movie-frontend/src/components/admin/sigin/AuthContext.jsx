import React, { createContext, useContext, useState, useEffect } from "react";
// 👇 1. IMPORT QUAN TRỌNG: Dùng api đã cấu hình axiosClient
// (Kiểm tra kỹ đường dẫn này so với thư mục máy bạn)
import api from '../../../utils/axiosClient.js'; 
import { socket } from '../../../socket/socket.js'; // Import socket đã cấu hình

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Khi F5, lấy thông tin user từ LocalStorage để hiện tên/avatar
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);
 
  // --- HÀM ĐĂNG NHẬP ---
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    if (userData && userData.id) {
    socket.auth = { userId: userData.id };
    socket.connect(); // Bật kết nối ngay
    socket.emit("joinRoom", userData.id); // Tham gia phòng ngay
}
  };

  // --- HÀM ĐĂNG XUẤT (CẦN SỬA CHỖ NÀY) ---
  const logout = async () => {
    try {
        // 👇 BƯỚC 1: Gọi lên Server để Server xóa Cookie HttpOnly
        // (Nếu không có dòng này, Cookie vẫn còn, F5 lại vẫn vào được)
        await api.post('/users/logout'); 
        // ⚠️ Lưu ý: Đường dẫn '/users/logout' hay '/logout' tùy thuộc vào router bên backend bạn đặt là gì.
        
    } catch (error) {
        console.error("Lỗi khi gọi API logout:", error);
    } finally {
        // 👇 BƯỚC 2: Dọn dẹp sạch sẽ ở Client (Dù Server lỗi cũng phải xóa)
        setUser(null);
        localStorage.removeItem("user");
        
        // 👇 BƯỚC 3: Reset cứng trang web về Login
        // (Dùng window.location để đảm bảo xóa sạch bộ nhớ đệm react)
        window.location.href = '/home';
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook để các file khác gọi dùng
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  return useContext(AuthContext);
};