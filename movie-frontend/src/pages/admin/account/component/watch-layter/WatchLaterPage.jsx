import React, { useEffect, useState } from 'react';
import { Bookmark } from 'lucide-react';
import { Toaster } from 'react-hot-toast';
import { useAuth } from '../../../../../components/admin/sigin/AuthContext';
import { getMyList } from './watchLaterService';
import WatchLaterCard from './WatchLaterCard.jsx';
import Navbar from '../../../../../components/navbar/NavBar'; // Import Navbar của bạn
import Footer from '../../../../../components/footer/Footer'; // Import Footer của bạn

const WatchLaterPage = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) fetchList();
  }, [user]);

  const fetchList = async () => {
    setLoading(true);
    const data = await getMyList(user.id);
    setMovies(data);
    setLoading(false);
  };

  // Hàm này truyền xuống Card để cập nhật giao diện ngay khi xóa
  const handleRemoveFromList = (removedId) => {
    setMovies(prev => prev.filter(m => (m.movie_id || m.id) !== removedId));
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
        <Navbar />
        
        {/* Cấu hình Toast nằm trên cùng */}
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
        <div className="flex-grow container mx-auto px-4 py-8 mt-16">
            {/* Header */}
            <div className="flex items-center gap-3 mb-8 border-b border-gray-800 pb-4">
                <Bookmark className="text-red-600" size={32} />
                <h1 className="text-3xl whitespace-nowrap font-bold">Danh Sách Của Tôi</h1>
                <span className="text-gray-500 whitespace-nowrap text-sm mt-2">({movies.length} phim)</span>
            </div>

            {/* Content */}
            {loading ? (
                <div className="text-center py-20 text-gray-500">Đang tải danh sách...</div>
            ) : movies.length > 0 ? (
                <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-4">
                    {movies.map((movie) => (
                        <WatchLaterCard 
                            key={movie.movie_id || movie.id} 
                            movie={movie} 
                            onRemove={handleRemoveFromList}
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 flex flex-col items-center justify-center opacity-50">
                    <Bookmark size={64} className="mb-4 text-gray-600" />
                    <p className="text-xl font-medium">Chưa có phim nào trong danh sách</p>
                    <p className="text-sm mt-2 text-gray-500">Hãy bấm nút "Danh Sách" khi xem phim để lưu vào đây.</p>
                </div>
            )}
        </div>

        <Footer />
    </div>
  );
};

export default WatchLaterPage;