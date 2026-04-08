import React, { useState, useEffect } from 'react';
import { Plus, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../../../../components/admin/sigin/AuthContext'; // Sửa đường dẫn AuthContext cho đúng
import { toggleSaveMovie, checkIsSaved } from './watchLaterService';

const BookmarkButton = ({ movieId }) => {
    const [isSaved, setIsSaved] = useState(false);
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    // Check trạng thái khi load trang
    useEffect(() => {
        if (user && movieId) {
            checkIsSaved(user.id, movieId).then(status => setIsSaved(status));
        }
    }, [user, movieId]);

    const handleToggle = async (e) => {
        e.preventDefault(); e.stopPropagation();
        
        if (!user) {
            toast.error("Bạn cần đăng nhập để lưu phim!");
            return;
        }
        if (loading) return;

        setLoading(true);
        // Optimistic UI: Đổi màu ngay lập tức cho mượt
        const prevState = isSaved;
        setIsSaved(!isSaved);

        const res = await toggleSaveMovie(user.id, movieId);

        if (res && res.success) {
            toast.success(res.status === 'added' ? "Đã thêm vào danh sách!" : "Đã bỏ khỏi danh sách!");
            // Cập nhật lại theo server xác nhận
            setIsSaved(res.status === 'added');
        } else {
            // Nếu lỗi thì quay xe
            setIsSaved(prevState);
            toast.error("Lỗi kết nối!");
        }
        setLoading(false);
    };

    return (
        <button 
            onClick={handleToggle}
            disabled={loading}
            className={`
                flex items-center gap-2 px-5 py-2 rounded-full font-bold text-sm transition-all duration-300 transform active:scale-95
                ${isSaved 
                    ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]' // Đã lưu: Đỏ rực
                    : 'bg-[#222] text-white border border-gray-600 hover:bg-[#333] hover:border-white' // Chưa lưu
                }
            `}
        >
            {loading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
            ) : (
                isSaved ? <Check size={18} /> : <Plus size={18} />
            )}
            {isSaved ? 'Đã Lưu' : 'Danh Sách'}
        </button>
    );
};

export default BookmarkButton;