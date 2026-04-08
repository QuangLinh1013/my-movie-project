import axios from 'axios';

// Đổi lại cho đúng IP/Port server của bạn
const API_URL = 'http://localhost:8080';

// 1. Lấy danh sách phim đã lưu (Đã Map chuẩn hóa dữ liệu)
export const getMyList = async (userId) => {
    try {
        const response = await axios.get(`${API_URL}/watch-later/list/${userId}`);
        
        if (response.data.success) {
            // 👇 MAP DỮ LIỆU GIỐNG HỆT BÊN HISTORY 👇
            return response.data.data.map(item => ({
                ...item,

                // 1. CHUẨN HÓA ID
                // Giúp giao diện dùng item.id hay item.movie_id đều được
                id: item.movie_id || item.id,

                // 2. CHUẨN HÓA SLUG
                slug: item.slug || '',

                // 3. XỬ LÝ ẢNH POSTER (Quan trọng)
                // Kiểm tra nếu link đã có http thì giữ nguyên, chưa có thì nối domain vào
                posterUrl: item.poster_path 
                    ? (item.poster_path.startsWith('http') ? item.poster_path : `${API_URL}${item.poster_path}`)
                    : 'https://via.placeholder.com/300x450?text=No+Image',

                // 4. XỬ LÝ VIDEO CHO PLAYER
                // Map m3u8_url vào biến videoMovie để trang MovieDetail tự nhận
                videoMovie: item.m3u8_url || item.video_url || '',
                trailer_link: item.m3u8_url || item.video_url || '',

                // 5. GIỜ LƯU (Bên này là added_at, bên kia là watched_at)
                added_at: item.added_at || new Date().toISOString()
            }));
        }
        return [];
    } catch (error) {
        console.error("Lỗi lấy danh sách xem sau:", error);
        return [];
    }
};

// 2. Thêm hoặc Xóa (Toggle)
export const toggleSaveMovie = async (userId, movieId) => {
    try {
        const response = await axios.post(`${API_URL}/watch-later/toggle`, { userId, movieId });
        return response.data; 
    } catch (error) {
        console.error("Lỗi toggle phim:", error);
        return { success: false, message: "Lỗi kết nối" };
    }
};

// 3. Kiểm tra trạng thái (để nút sáng/tối)
export const checkIsSaved = async (userId, movieId) => {
    try {
        const response = await axios.get(`${API_URL}/watch-later/check`, {
            params: { userId, movieId }
        });
        return response.data.isSaved;
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
        return false;
    }
};