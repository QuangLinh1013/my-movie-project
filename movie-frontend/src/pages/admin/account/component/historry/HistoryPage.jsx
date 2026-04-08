import React, { useEffect, useState } from 'react';
import { useAuth } from '../../../../../components/admin/sigin/AuthContext'; 
import { getHistory } from './historyService';
import HistoryCard from './HistoryCard'; 
import Navbar from '../../../../../components/navbar/Navbar';
import Footer from '../../../../../components/footer/Footer';

// --- SỬA LẠI DÒNG NÀY (Import trực tiếp từ thư viện) ---
import { Toaster } from 'react-hot-toast'; 

const HistoryPage = () => {
  const [historyList, setHistoryList] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const loadData = async () => {
      if (user && user.id) {
        try {
          const data = await getHistory(user.id);
          setHistoryList(data);
        } catch (error) {
          console.error("Lỗi tải trang lịch sử:", error);
        }
      }
      setLoading(false);
    };
    loadData();
  }, [user]);

  // --- HÀM MỚI: Xử lý khi xóa thành công (Cập nhật State) ---
  const handleRemoveMovie = (deletedMovieId) => {
      // Lọc bỏ phim vừa xóa ra khỏi danh sách
      setHistoryList(currentList => 
          currentList.filter(movie => (movie.movie_id || movie.id) !== deletedMovieId)
      );
  };

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-white text-xl animate-pulse">Đang tải lịch sử...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />
      
      {/* Cấu hình hiển thị Toast */}
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#333',
            color: '#fff',
            border: '1px solid #444',
          },
          success: {
            iconTheme: {
              primary: '#ef4444', // Màu đỏ của nút xóa
              secondary: '#fff',
            },
          },
          error: {
             style: {
               background: '#333',
               color: '#ff4d4f',
             }
          }
        }}
      />

      <div className="flex-grow p-6 md:p-10 mt-16">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8 border-l-4 border-red-600 pl-4">
            <h1 className="text-2xl md:text-2xl whitespace-nowrap font-extrabold uppercase tracking-wide">
              Lịch sử xem phim
            </h1>
            <span className="bg-gray-800 text-xs whitespace-nowrap font-bold px-2 py-1 rounded text-gray-300">
              {historyList.length} phim
            </span>
          </div>
          {/* Grid Phim */}
          {historyList.length === 0 ? (
            <div className="text-center py-20 bg-[#111] rounded-xl border border-dashed border-gray-800">
              <p className="text-gray-500 mb-4">Bạn chưa xem bộ phim nào gần đây.</p>
              <a href="/" className="text-red-500 hover:underline">Quay về trang chủ</a>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-2">
              {historyList.map((movie) => (
                <HistoryCard 
                    key={movie.id || movie.movie_id} 
                    movie={movie} 
                    // QUAN TRỌNG: Truyền hàm cập nhật xuống cho con
                    onDeleteSuccess={handleRemoveMovie} 
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HistoryPage;