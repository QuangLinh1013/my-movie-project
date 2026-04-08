import React, { useEffect, useState, useMemo } from 'react';
// 👇 QUAN TRỌNG: Đổi axios thường thành api (axiosClient) để tự động gửi Cookie
import api from '../../utils/axiosClient.js'; 
import { Trash2, User, RefreshCw, Search as SearchIcon, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/components/ui/toast'; // Đảm bảo đường dẫn này đúng trong dự án của bạn
import Navbar from '../../components/navbar/Navbar.jsx';

const UserDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      
      // 👇 SỬA ĐỔI: Gọi qua 'api' instance
      // - Không cần điền http://localhost:8080 (đã có trong baseURL)
      // - Không cần gửi header Authorization (Cookie tự đi theo)
      const response = await api.get('/users/all-users');

      // Backend trả về: { message, users: [...] }
      // Kiểm tra kỹ cấu trúc response từ backend của bạn
      const listUser = response.data.users || response.data.data || [];
      setUsers(listUser);
      setLoading(false);
      setError(null);

    } catch (err) {
      console.error("Lỗi fetch users:", err);
      setLoading(false);
      setError("Không thể tải danh sách thành viên.");

      // Nếu lỗi 401/403 (Hết hạn cookie)
      if (err.response && (err.response.status === 401 || err.response.status === 403)) {
        toast('Phiên đăng nhập hết hạn!', { type: 'error', duration: 2000 });
        
        // Xóa thông tin user rác
        localStorage.removeItem('user');
        
        // Chuyển hướng về login
        setTimeout(() => { window.location.href = '/login' }, 1000);
      }
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm("CẢNH BÁO: Bạn có chắc chắn muốn xóa thành viên này không?")) {
      return;
    }

    try {
        // 👇 SỬA ĐỔI: Dùng api instance, không cần header thủ công
        await api.delete(`/users/delete/${userId}`);

        // Cập nhật UI ngay lập tức
        setUsers(users.filter(user => user.id !== userId));
        toast('Đã xóa thành công!', { type: 'success', duration: 2500 });

    } catch (error) {
        console.error("Lỗi xóa user:", error);
        toast('Lỗi: Không thể xóa (Có thể do lỗi server hoặc bạn không đủ quyền).', { type: 'error', duration: 3500 });
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Filter Logic (Giữ nguyên)
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter(u => (u.username || '').toLowerCase().includes(q) || String(u.id).includes(q));
  }, [users, query]);

  const total = users.length;
  const admins = users.filter(u => u.role && u.role.toLowerCase() === 'admin').length;

  if (loading) return <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center">Đang tải dữ liệu...</div>;
  
  // Giao diện giữ nguyên, chỉ sửa logic bên trên
  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8">
      <Navbar />
      <div className="max-w-7xl mt-18 mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-red-500 flex items-center gap-3">
              <User size={26}/> Quản Lý Thành Viên
            </h1>
            {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2">
              <SearchIcon size={16} className="text-gray-400 mr-2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm theo tên hoặc ID..."
                className="bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
              />
            </div>

            <button onClick={() => navigate('/')} className="flex items-center gap-2 px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md text-sm hover:bg-neutral-900/80">
              <Home size={16} /> Trang chủ
            </button>
            <button onClick={fetchUsers} className="flex items-center gap-2 px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md text-sm hover:bg-neutral-900/80">
              <RefreshCw size={16} /> Làm mới
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl shadow-sm">
            <div className="text-xs text-gray-400">Tổng Thành Viên</div>
            <div className="text-2xl font-bold mt-1">{total}</div>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl shadow-sm">
            <div className="text-xs text-gray-400">Quyền Admin</div>
            <div className="text-2xl font-bold mt-1">{admins}</div>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl shadow-sm">
            <div className="text-xs text-gray-400">Hoạt động</div>
            <div className="text-2xl font-bold mt-1">{total - admins}</div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-neutral-900/60">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Tên đăng nhập</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Vai trò</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {filtered.map((user) => (
                <tr key={user.id} className="hover:bg-neutral-900/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">#{user.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-9 w-9 bg-gradient-to-br from-red-600 to-rose-800 rounded-full flex items-center justify-center text-white mr-3">
                        <User size={16} />
                      </div>
                      <div className="text-sm font-medium text-white">{user.username}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      (user.role && user.role.toLowerCase() === 'admin')
                      ? 'bg-purple-100 text-purple-800' 
                      : 'bg-green-100 text-green-800'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleDelete(user.id)} className="inline-flex items-center gap-2 bg-neutral-800 hover:bg-red-700/10 text-red-400 hover:text-red-500 px-3 py-2 rounded-md transition-colors">
                      <Trash2 size={14} /> Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="p-10 text-center text-gray-500 flex flex-col items-center">
                <SearchIcon size={40} className="mb-2 opacity-20" />
                Không tìm thấy thành viên nào.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;