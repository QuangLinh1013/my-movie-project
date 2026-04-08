import React from 'react';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../components/admin/sigin/AuthContext'; // Kiểm tra lại đường dẫn import này nhé
import { Loader2, XCircle, ArrowLeft } from 'lucide-react';

const AdminRoute = () => {
  // 👇 Lấy thêm biến 'loading' từ AuthContext (Rất quan trọng)
  const { user, loading, logout } = useAuth(); 
  const navigate = useNavigate();

  // 1. TRẠNG THÁI ĐANG TẢI (Quan trọng)
  // Khi F5, React cần 1 tích tắc để lấy user từ LocalStorage/Cookie lên.
  // Nếu không có đoạn này, nó sẽ thấy user=null và đá về login ngay lập tức.
  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-2xl p-6 text-center shadow-xl">
          <div className="flex items-center justify-center mb-4">
            <Loader2 className="animate-spin text-red-500" size={36} />
          </div>
          <h3 className="text-lg font-semibold text-white">Đang xác thực...</h3>
        </div>
      </div>
    );
  }

  // 2. KIỂM TRA ĐĂNG NHẬP
  // Nếu tải xong mà vẫn không có user -> Chưa đăng nhập -> Về Login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. KIỂM TRA QUYỀN ADMIN
  // Logic kiểm tra quyền của bạn viết rất tốt, giữ nguyên
  const isAdmin = (user.role && (user.role === 'Admin' || user.role === 'admin')) || user.isAdmin || (Array.isArray(user.roles) && user.roles.includes('admin'));
  
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-6">
        <div className="w-full max-w-xl bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-xl flex flex-col items-center gap-4">
          <XCircle className="text-red-500" size={48} />
          <h3 className="text-xl font-bold text-white">Không có quyền truy cập</h3>
          <p className="text-sm text-gray-400 text-center">
            Tài khoản <strong>{user.username}</strong> không có quyền truy cập khu vực quản trị.
          </p>

          <div className="mt-4 w-full flex gap-3 justify-center">
            <button onClick={() => navigate('/')} className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-800/80 text-white rounded-md transition-colors">
              <ArrowLeft size={16}/> Về trang chủ
            </button>
            <button onClick={() => { logout(); }} className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors">
              Đăng xuất
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 4. THÀNH CÔNG -> CHO PHÉP TRUY CẬP
  return <Outlet />;
};

export default AdminRoute;