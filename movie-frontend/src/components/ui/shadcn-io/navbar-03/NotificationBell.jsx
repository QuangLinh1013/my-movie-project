import React, { useState, useEffect, } from 'react';
import { FaBell, FaCheckDouble, FaCreditCard, FaExclamationTriangle, FaFilm } from 'react-icons/fa';
import { socket } from '../../../../socket/socket'; 
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const NotificationBell = () => {
    // --- STATE ---
    const [notifications, setNotifications] = useState([]); 
    const [unreadCount, setUnreadCount] = useState(0); 
    const [isOpen, setIsOpen] = useState(false);
    const [isShaking, setIsShaking] = useState(false);
    const [isLoading, setIsLoading] = useState(false); 

    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    // --- 1. GỌI API ---
    const fetchNotifications = async () => {
        if (!user) return;
        if (notifications.length === 0) setIsLoading(true);
        
        try {
            const res = await axios.get('http://localhost:8080/notifications1/', {
                withCredentials: true 
            });
            const rawData = res.data.data || [];

            // VISUAL TRICK: Ép thành đã đọc khi load trang (để giao diện sạch)
            const processedData = rawData.map(item => ({ ...item, is_read: 1 }));
            setNotifications(processedData); 
            setUnreadCount(2); // Reset về 0 khi load trang

        } catch (error) {
            console.error("Lỗi lấy thông báo:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); 

    // --- 2. SOCKET ---
    useEffect(() => {
        if (!user) return;
        function handleNewNotification(data) {
            setIsShaking(true);
            setTimeout(() => setIsShaking(false), 1000);
            setUnreadCount(prev => prev + 1);

            const newNoti = {
                ...data,
                id: data.id || Date.now(),
                is_read: 0, 
                created_at: new Date()
            };
            setNotifications(prev => [newNoti, ...prev]);
        }
        socket.on("getNotification", handleNewNotification);
        return () => socket.off("getNotification", handleNewNotification);
    }, []);

    // --- 3. XỬ LÝ ---
    const handleReadNotification = async (item) => {
        if (item.is_read === 0) {
            setNotifications(prev => prev.map(n => n.id === item.id ? { ...n, is_read: 1 } : n));
            setUnreadCount(prev => Math.max(0, prev - 1));
        }
        setIsOpen(false);
        if (item.link) navigate(item.link);
    };

    const handleMarkAllRead = async () => {
        setNotifications(prev => prev.map(n => ({ ...n, is_read: 1 })));
        setUnreadCount(0);
    };

    // --- HELPER ---
    const getIconByType = (type) => {
        switch (type) {
            case 'payment': return <FaCreditCard className="text-green-500" />;
            case 'system': return <FaExclamationTriangle className="text-yellow-500" />;
            case 'movie': return <FaFilm className="text-red-500" />;
            default: return <FaBell className="text-gray-400" />;
        }
    };

    const formatTime = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        // 1. THÊM SỰ KIỆN HOVER VÀO WRAPPER CHA
        <div 
            className="relative mx-4 z-[9999] py-2" // Padding-y để tạo vùng đệm cho chuột
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            {/* === ICON CHUÔNG === */}
            <button 
                className={`relative p-2 rounded-full transition-all duration-300 outline-none group 
                    ${isOpen ? 'bg-zinc-800 text-white' : 'hover:bg-zinc-800 text-gray-300'} 
                    ${isShaking ? 'animate-wiggle' : ''}`}
            >
                <FaBell className={`text-2xl transition-colors duration-300 ${isOpen || unreadCount > 0 ? 'text-red-600' : 'group-hover:text-white'}`} />
                
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[9px] font-bold text-white ring-2 ring-[#000] animate-pulse">
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </button>

            {/* === DROPDOWN MENU === */}
            {/* Transition mượt mà */}
            <div className={`absolute right-0 top-full mt-1 w-72 sm:w-80 transform transition-all duration-200 origin-top-right ease-out
                ${isOpen ? 'opacity-100 scale-100 translate-y-0 visible' : 'opacity-0 scale-95 -translate-y-2 invisible'}`}
            >
                {/* Cầu nối vô hình để chuột không bị hụt */}
                <div className="absolute -top-4 left-0 w-full h-4 bg-transparent"></div>

                {/* Mũi tên chỉ lên */}
                <div className="absolute top-[-5px] right-[14px] w-3 h-3 bg-[#141414] border-l border-t border-red-600/50 transform rotate-45 z-[10000]"></div>

                {/* --- KHUNG CHÍNH (CÓ VIỀN ĐỎ) --- */}
                {/* border-red-600/40 tạo viền đỏ mờ, shadow đỏ tạo hiệu ứng phát sáng */}
                <div className="bg-[#141414]/95 backdrop-blur-md rounded-lg shadow-[0_0_15px_rgba(220,38,38,0.15)] border border-red-600/40 overflow-hidden">
                    
                    {/* Header nhỏ gọn */}
                    <div className="flex items-center justify-between px-3 py-2 border-b border-red-600/20 bg-[#1f1f1f]/80">
                        <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                            Thông báo
                        </h3>
                        {unreadCount > 0 && (
                            <button onClick={handleMarkAllRead} className="text-[10px] text-zinc-400 hover:text-red-500 flex items-center gap-1 font-medium transition-colors">
                                <FaCheckDouble /> Đã đọc
                            </button>
                        )}
                    </div>

                    {/* Danh sách */}
                    <div className="max-h-[300px] overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent">
                        {isLoading && notifications.length === 0 ? (
                            <div className="py-4 text-center text-gray-500 text-[10px]">Đang tải...</div>
                        ) : notifications.length === 0 ? (
                            <div className="py-8 text-center flex flex-col items-center justify-center gap-2 opacity-50">
                                <FaBell className="text-zinc-600 text-xl" />
                                <span className="text-zinc-500 text-xs">Trống</span>
                            </div>
                        ) : (
                            notifications.slice(0, 5).map((item) => (
                                <div 
                                    key={item.id}
                                    onClick={() => handleReadNotification(item)}
                                    className={`relative flex gap-3 px-3 py-2 cursor-pointer transition-all border-b border-zinc-800/50 last:border-0 group
                                        ${item.is_read === 0
                                            ? 'bg-red-900/10 hover:bg-red-900/20' // Tin mới: Nền đỏ rất nhạt
                                            : 'hover:bg-zinc-800/40'
                                        }
                                    `}
                                >
                                    {/* Icon nhỏ gọn */}
                                    <div className={`mt-1 flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full shadow-sm
                                        ${item.is_read === 0 ? 'bg-zinc-700' : 'bg-zinc-900'}`}>
                                        <div className="text-sm">{getIconByType(item.type)}</div>
                                    </div>

                                    {/* Nội dung */}
                                    <div className="flex-1 pr-1">
                                        <div className="flex justify-between items-start">
                                            <p className={`text-xs font-bold line-clamp-1 ${item.is_read === 0 ? 'text-white' : 'text-zinc-400'}`}>
                                                {item.title}
                                            </p>
                                            {item.is_read === 0 && <span className="h-1.5 w-1.5 bg-red-600 rounded-full shadow-[0_0_5px_red]"></span>}
                                        </div>
                                        <p className="text-[10px] mt-0.5 line-clamp-2 text-zinc-400 group-hover:text-zinc-300">
                                            {item.message}
                                        </p>
                                        <p className="text-[9px] mt-1 text-zinc-600 font-mono">
                                            {formatTime(item.created_at)}
                                        </p>
                                    </div>
                                    
                                    {/* Thanh đỏ bên trái khi hover */}
                                    <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-red-600 opacity-0 group-hover:opacity-100 transition-all"></div>
                                </div>
                            ))
                        )}
                    </div>
                    
                    {/* Footer nhỏ gọn */}
                  
                </div>
            </div>
        </div>
    );
};

export default NotificationBell;