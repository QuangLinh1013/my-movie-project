import React, { useState } from 'react';
import axios from 'axios';
import { FaPaperPlane, FaUser, FaHeading, FaLink, FaExclamationCircle, FaCheckCircle, FaBell, FaCreditCard, FaFilm, FaExclamationTriangle } from 'react-icons/fa';
import Navbar from '../../components/navbar/NavBar.jsx';
const AdminSendNotification = () => {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: '' }
    
    const [formData, setFormData] = useState({
        user_id: '',
        title: '',
        message: '',
        type: 'system',
        link: ''
    });

    // Hàm xử lý thay đổi input
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Hàm gửi thông báo
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);

        // Chuẩn bị dữ liệu (Nếu user_id rỗng thì coi là null -> Gửi all)
        const payload = {
            ...formData,
            user_id: formData.user_id ? parseInt(formData.user_id) : null
        };

        try {
            // 👇 GỌI API BACKEND BẠN VỪA TẠO
            await axios.post('http://localhost:8080/notifications1/send', payload, {
                withCredentials: true
            });

            setStatus({ type: 'success', message: '🚀 Đã bắn thông báo thành công!' });
            
            // Reset form sau khi gửi (giữ lại type cho tiện)
            setFormData({ ...formData, title: '', message: '', link: '' });

        } catch (error) {
            console.error(error);
            setStatus({ type: 'error', message: '❌ Lỗi: ' + (error.response?.data?.message || error.message) });
        } finally {
            setLoading(false);
        }
    };

    // Helper để hiển thị icon xem trước
    const getIconByType = (type) => {
        switch (type) {
            case 'payment': return <FaCreditCard className="text-green-500" />;
            case 'system': return <FaExclamationTriangle className="text-yellow-500" />;
            case 'movie': return <FaFilm className="text-red-500" />;
            default: return <FaBell className="text-gray-400" />;
        }
    };

    return (
        <div className="min-h-screen bg-black text-zinc-300 p-8 flex items-center justify-center font-sans">
            <Navbar />
            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* --- CỘT TRÁI: FORM NHẬP LIỆU --- */}
                <div className="bg-[#141414] p-8 rounded-2xl border border-zinc-800 shadow-2xl">
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                        <FaPaperPlane className="text-red-600" /> Gửi Thông Báo
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* User ID */}
                        <div>
                            <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Gửi tới (User ID)</label>
                            <div className="relative">
                                <FaUser className="absolute top-3 left-3 text-zinc-600" />
                                <input 
                                    type="number" 
                                    name="user_id"
                                    placeholder="Để trống để gửi cho TẤT CẢ (System)"
                                    value={formData.user_id}
                                    onChange={handleChange}
                                    className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:border-red-600 transition-colors"
                                />
                            </div>
                            <p className="text-[10px] text-zinc-600 mt-1">* Ví dụ: 75. Nếu để trống sẽ gửi broadcast.</p>
                        </div>

                        {/* Loại thông báo */}
                        <div>
                            <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Loại thông báo</label>
                            <select 
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-lg py-2 px-4 focus:outline-none focus:border-red-600 appearance-none"
                            >
                                <option value="system">⚠️ Hệ thống (System)</option>
                                <option value="payment">💳 Thanh toán (Payment)</option>
                                <option value="movie">🎬 Phim ảnh (Movie)</option>
                                <option value="default">🔔 Mặc định</option>
                            </select>
                        </div>

                        {/* Tiêu đề */}
                        <div>
                            <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Tiêu đề</label>
                            <div className="relative">
                                <FaHeading className="absolute top-3 left-3 text-zinc-600" />
                                <input 
                                    type="text" 
                                    name="title"
                                    required
                                    placeholder="Ví dụ: Bảo trì hệ thống"
                                    value={formData.title}
                                    onChange={handleChange}
                                    className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:border-red-600"
                                />
                            </div>
                        </div>

                        {/* Nội dung */}
                        <div>
                            <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Nội dung tin nhắn</label>
                            <textarea 
                                name="message"
                                required
                                rows="3"
                                placeholder="Nhập nội dung thông báo..."
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-lg py-2 px-4 focus:outline-none focus:border-red-600"
                            ></textarea>
                        </div>

                        {/* Link */}
                        <div>
                            <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Đường dẫn (Link)</label>
                            <div className="relative">
                                <FaLink className="absolute top-3 left-3 text-zinc-600" />
                                <input 
                                    type="text" 
                                    name="link"
                                    placeholder="/profile, /payment, https://..."
                                    value={formData.link}
                                    onChange={handleChange}
                                    className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:border-red-600"
                                />
                            </div>
                        </div>

                        {/* Thông báo trạng thái */}
                        {status && (
                            <div className={`p-3 rounded-lg text-sm flex items-center gap-2 ${status.type === 'success' ? 'bg-green-900/30 text-green-400 border border-green-800' : 'bg-red-900/30 text-red-400 border border-red-800'}`}>
                                {status.type === 'success' ? <FaCheckCircle /> : <FaExclamationCircle />}
                                {status.message}
                            </div>
                        )}

                        {/* Button Gửi */}
                        <button 
                            type="submit" 
                            disabled={loading}
                            className={`w-full py-3 rounded-lg font-bold uppercase tracking-wider transition-all transform active:scale-95
                                ${loading 
                                    ? 'bg-zinc-700 text-zinc-500 cursor-not-allowed' 
                                    : 'bg-red-600 hover:bg-red-700 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]'
                                }
                            `}
                        >
                            {loading ? 'Đang gửi...' : 'Gửi Thông Báo'}
                        </button>
                    </form>
                </div>

                {/* --- CỘT PHẢI: PREVIEW (XEM TRƯỚC) --- */}
                <div className="flex flex-col gap-6">
                    <div className="bg-[#1f1f1f] p-6 rounded-2xl border border-zinc-800">
                        <h3 className="text-sm font-bold text-zinc-400 uppercase mb-4">Xem trước giao diện</h3>
                        
                        {/* Mô phỏng Notification Item */}
                        <div className="relative flex gap-3 px-4 py-3 bg-[#2a2a2a] rounded-lg border-l-4 border-red-600 shadow-lg">
                            <span className="absolute top-2 right-2 h-2 w-2 bg-red-600 rounded-full shadow-[0_0_5px_#dc2626] animate-pulse"></span>
                            
                            <div className="mt-1 flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-zinc-700 shadow-sm">
                                {getIconByType(formData.type)}
                            </div>

                            <div className="flex-1 pr-4">
                                <p className="text-sm font-bold text-white line-clamp-1">
                                    {formData.title || "Tiêu đề thông báo..."}
                                </p>
                                <p className="text-xs mt-1 line-clamp-2 text-zinc-300">
                                    {formData.message || "Nội dung thông báo sẽ hiển thị ở đây. Hãy viết gì đó hấp dẫn!"}
                                </p>
                                <p className="text-[10px] mt-2 text-zinc-500 font-mono">
                                    {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 text-xs text-zinc-500">
                            <p><strong>Gửi tới:</strong> {formData.user_id ? `User ID: ${formData.user_id}` : "TẤT CẢ USER"}</p>
                            <p><strong>Loại:</strong> {formData.type}</p>
                        </div>
                    </div>

                    {/* Hướng dẫn nhanh */}
                    <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800/50 text-sm text-zinc-400">
                        <h4 className="font-bold text-white mb-2">Lưu ý:</h4>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Nếu nhập <strong>User ID</strong>, tin nhắn sẽ chỉ gửi đến người đó (Socket riêng).</li>
                            <li>Nếu <strong>bỏ trống User ID</strong>, tin nhắn sẽ gửi đến toàn bộ hệ thống (Broadcast).</li>
                            <li>Các user đang online sẽ nhận được thông báo ngay lập tức (Rung chuông).</li>
                        </ul>
                    </div>
                </div>
            
            </div>
        </div>
    );
};

export default AdminSendNotification;