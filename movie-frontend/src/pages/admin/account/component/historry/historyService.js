import axios from 'axios';

const API_DOMAIN = 'http://localhost:8080';

export const getHistory = async (userId) => {
  try {
    const response = await axios.get(`${API_DOMAIN}/history/history/${userId}`);
    
    if (response.data.success) {
      // Map lại dữ liệu
      return response.data.data.map(item => {
        
        // --- LOGIC XỬ LÝ ẢNH (SỬA LẠI ĐOẠN NÀY) ---
        let finalPosterUrl = 'https://via.placeholder.com/180x270?text=No+Image';
        
        if (item.poster_path) {
            // Nếu là link Cloudinary (có http) -> Giữ nguyên
            if (item.poster_path.startsWith('http')) {
                finalPosterUrl = item.poster_path;
            } 
            // Nếu là link Local cũ -> Nối domain vào
            else {
                finalPosterUrl = `${API_DOMAIN}${item.poster_path}`;
            }
        }
        // ------------------------------------------

        return {
            ...item,

            // 1. CHUẨN HÓA ID
            id: item.movie_id || item.id,

            // 2. CHUẨN HÓA SLUG
            slug: item.slug || '',

            // 3. Gán biến ảnh đã xử lý ở trên
            posterUrl: finalPosterUrl,

            // 4. XỬ LÝ VIDEO
            videoMovie: item.m3u8_url || item.video_url || '',
            trailer_link: item.m3u8_url || item.video_url || '', 
            
            // 5. Xử lý thời gian xem
            watched_at: item.watched_at || new Date().toISOString()
        };
      });
    }
    return [];
  } catch (error) {
    console.error("❌ Lỗi fetch history:", error);
    return [];
  }
};

export const deleteHistoryItem = async (userId, movieId) => {
    try {
        // Dùng method DELETE, truyền data trong property 'data' (ĐÚNG CHUẨN AXIOS)
        const response = await axios.delete(`${API_DOMAIN}/history/delete`, {
            data: { userId, movieId }
        });
        return response.data;
    } catch (error) {
        console.error("Lỗi xóa lịch sử:", error);
        return { success: false };
    }
};