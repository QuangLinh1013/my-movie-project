import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Edit, Plus, Star, Film, Loader2 } from 'lucide-react';
import { toast } from '../../components/ui/toast';
// Import đúng Context bạn đang dùng
import { useMovies1 } from '../../components/navbar/phimchieurap/Moviecontext1'; 
import Navbar from '../../components/navbar/Navbar.jsx';
const ManageMovies = () => {
  // Lấy danh sách phim và hàm fetchMovies để load lại sau khi xóa
  const { movies, loading, fetchMovies } = useMovies1();

  // Hàm xử lý xóa phim
  const handleDelete = async (id, title) => {
    // 1. Hỏi xác nhận trước khi xóa
    const confirm = window.confirm(`⚠️ Bạn có chắc muốn xóa phim: "${title}" không?\nHành động này không thể hoàn tác!`);
    
    if (!confirm) return;

    try {
      // 2. Gọi API Xóa
      const res = await fetch(`http://localhost:8080/movies1/delete/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        toast("✅ Đã xóa phim thành công!");
        // 3. Load lại danh sách phim ngay lập tức
        fetchMovies(); 
      } else {
        const data = await res.json();
        alert("❌ Lỗi: " + data.message);
      }
    } catch (error) {
      console.error("Lỗi xóa phim:", error);
      alert("❌ Lỗi kết nối đến Server");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <Loader2 className="w-8 h-8 animate-spin text-red-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12">
      <Navbar />
      <div className="max-w-7xl mx-auto mt-12">
        
        {/* HEADER: Tiêu đề + Nút Thêm Phim */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Film className="text-red-600 w-8 h-8" />
              Danh Sách Phim
            </h1>
            <p className="text-neutral-400 mt-1">Quản lý, chỉnh sửa và xóa phim khỏi hệ thống.</p>
          </div>
          
          <Link 
            to="/addmovie" 
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 px-6 rounded-lg flex items-center gap-2 shadow-lg shadow-red-900/20 transition-all"
          >
            <Plus className="w-5 h-5" />
            Thêm Phim Mới
          </Link>
        </div>

        {/* TABLE: Bảng danh sách */}
        <div className="bg-[#141414] rounded-xl border border-neutral-800 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-900 text-neutral-400 text-sm border-b border-neutral-800">
                  <th className="p-4 font-medium">Poster</th>
                  <th className="p-4 font-medium">Tên Phim</th>
                  <th className="p-4 font-medium">Thể Loại</th>
                  <th className="p-4 font-medium text-center">VIP</th>
                  <th className="p-4 font-medium text-center">Điểm</th>
                  <th className="p-4 font-medium text-right">Hành Động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800">
                {movies.length > 0 ? (
                  movies.map((movie) => (
                    <tr key={movie.id} className="hover:bg-neutral-800/50 transition-colors group">
                      
                      {/* Cột 1: Poster */}
                      <td className="p-4 w-[100px]">
                        <div className="w-16 h-24 rounded overflow-hidden border border-neutral-700 relative">
                           <img 
                              src={movie.trailerUrl} 
                              alt={movie.title} 
                              className="w-full h-full object-cover"
                              onError={(e) => e.target.src = 'https://via.placeholder.com/150'}
                           />
                        </div>
                      </td>

                      {/* Cột 2: Tên & ID */}
                      <td className="p-4">
                        <h3 className="font-bold text-base text-white group-hover:text-red-500 transition-colors">
                          {movie.title}
                        </h3>
                        <span className="text-xs text-neutral-500 font-mono">ID: {movie.id}</span>
                        <div className="flex md:hidden mt-2 gap-2 text-xs text-neutral-400">
                            <span>{movie.duration}</span> • <span>{movie.genre}</span>
                        </div>
                      </td>

                      {/* Cột 3: Thể loại */}
                      <td className="p-4">
                        <span className="bg-neutral-800 text-neutral-300 px-2 py-1 rounded text-xs border border-neutral-700">
                          {movie.genre}
                        </span>
                      </td>

                      {/* Cột 4: VIP Badge */}
                      <td className="p-4 text-center">
                        {movie.is_vip === 1 || movie.is_vip === true ? (
                          <span className="bg-red-900/30 text-red-500 px-2 py-0.5 rounded text-xs font-bold border border-red-900/50">
                            VIP
                          </span>
                        ) : (
                          <span className="bg-green-900/30 text-green-500 px-2 py-0.5 rounded text-xs font-bold border border-green-900/50">
                            Free
                          </span>
                        )}
                      </td>

                      {/* Cột 5: Rating */}
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1 text-yellow-500 font-bold text-sm">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          {movie.rating || 0}
                        </div>
                      </td>

                      {/* Cột 6: Actions */}
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {/* Nút Xóa */}
                          <button 
                            onClick={() => handleDelete(movie.id, movie.title)}
                            className="p-2 bg-neutral-800 hover:bg-red-600 hover:text-white text-neutral-400 rounded transition-all"
                            title="Xóa phim này"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="p-10 text-center text-neutral-500">
                      Chưa có bộ phim nào. Hãy thêm phim mới!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        
        {/* Footer thống kê nhỏ */}
        <div className="mt-4 text-neutral-500 text-sm text-right">
          Tổng cộng: {movies.length} bộ phim
        </div>

      </div>
    </div>
  );
};

export default ManageMovies;