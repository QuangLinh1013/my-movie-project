"use client";
import React, { useState, useEffect } from "react";
import NavBar from "@/components/navbar/NavBar";
import VideoPlayer from "./VideoPlayer";
import ScheduleSidebar from "./ScheduleSidebar";
import TVChannelNav from "./TVChannelNav";
import TVChannelGrid from "./TVChannelGrid";
import Footer from "@/components/footer/Footer";
import { Tv, Radio } from "lucide-react";

// --- 1. Hàm giả lập lịch chiếu (Giữ nguyên để giao diện không bị lỗi) ---
// Sau này bạn có thể thay thế bằng API /tv/schedule nếu muốn
const getMockSchedule = (channelName) => {
  const name = channelName ? channelName.toUpperCase() : "";
  // Logic giả lập đơn giản
  if (name.includes("HTV3")) {
    return [
      { time: "18:00", title: "Conan: Thám tử lừng danh" },
      { time: "19:00", title: "Gia đình là số 1" }
    ];
  }
  if (name.includes("VTV")) {
    return [
      { time: "20:00", title: "Thời sự" },
      { time: "21:00", title: "Phim truyện" }
    ];
  }
  return [{ time: "00:00", title: "Đang cập nhật lịch phát sóng..." }];
};

// --- 2. Component Chính ---
export default function TV() {
  
  // State quản lý dữ liệu
  const [channels, setChannels] = useState([]);       // Danh sách kênh
  const [navCategories, setNavCategories] = useState([]); // Danh sách Menu (VTV, HTV...)
  
  const [activeChannel, setActiveChannel] = useState(null); // Kênh đang xem
  const [channelFilterKey, setChannelFilterKey] = useState('ALL');
  const [schedule, setSchedule] = useState([]);

  // --- KẾT NỐI API BACKEND (Thay thế cho parseM3U cũ) ---
  useEffect(() => {
    // 1. Gọi API lấy danh sách kênh từ Database
    fetch('http://localhost:8080/tv/channels')
      .then(res => res.json())
      .then(data => {
        setChannels(data);
        
        // Mặc định chọn kênh đầu tiên nếu có dữ liệu
        if (data.length > 0) {
           setActiveChannel(data[0]);
        }
      })
      .catch(err => console.error("Lỗi kết nối API Channels:", err));

    // 2. Gọi API lấy Menu lọc (VTV, HTV...) từ Database
    fetch('http://localhost:8080/tv/nav')
      .then(res => res.json())
      .then(data => {
        setNavCategories(data);
      })
      .catch(err => console.error("Lỗi kết nối API Nav:", err));
  }, []);

  // Khi activeChannel thay đổi -> Cập nhật Lịch chiếu (Giả lập)
  useEffect(() => {
    if (activeChannel) {
      const newSchedule = getMockSchedule(activeChannel.name);
      setSchedule(newSchedule);
    }
  }, [activeChannel]);

  return (
    <div className="pt-[80px] bg-black min-h-screen text-white">
      <NavBar />
      
      <div className="max-w-8xl mx-auto px-4">
        
        {/* --- GIỮ NGUYÊN CẤU TRÚC GIAO DIỆN CỦA BẠN --- */}
        <div className="flex flex-col lg:flex-row items-start lg:items-stretch mb-6">
          {/* Video area */}
          <div className="flex-1">
            <div className="bg-black overflow-hidden aspect-video border border-gray-900 shadow-2xl">
              {/* Truyền URL từ API vào Player */}
              <VideoPlayer url={activeChannel?.url} />
            </div>
            
            <div className="py-6 ml-1 pl-5 border-l-4 border-red-600 flex flex-col justify-center">
                {/* Tên kênh: To, Đậm, Viết hoa */}
                <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight uppercase drop-shadow-md">
                    {activeChannel ? activeChannel.name : (
                        <span className="animate-pulse text-gray-400">Đang tải kênh...</span>
                    )}
                </h1>

                {/* Dòng mô tả: Có icon, màu nhạt hơn */}
                <div className="mt-2 text-gray-300 text-sm md:text-base flex items-center gap-2 font-medium">
                    {activeChannel?.network ? (
                        <>
                            <Tv size={16} className="text-red-500" />
                            <span>Đang phát trên: <span className="text-white">{activeChannel.name}</span></span>
                        </>
                    ) : (
                        <>
                            <Radio size={16} className="text-blue-400" />
                            <span>Truyền hình trực tuyến</span>
                        </>
                    )}
                    
                    {/* Nhãn LIVE nhấp nháy */}
                    <span className="ml-3 flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    <span className="text-[10px] font-bold text-red-500 tracking-wider">LIVE</span>
                </div>
            </div>
          </div>

          {/* Schedule area */}
          <div className="w-full h-[715px] lg:w-[390px] lg:ml-4">
            <ScheduleSidebar 
              schedule={schedule} 
              currentChannel={activeChannel}
              channels={channels}
              onChannelChange={setActiveChannel}
            />
          </div>
        </div>

        {/* Navigation & Grid */}
        {/* Truyền categories từ API xuống Nav */}
        <TVChannelNav 
            categories={navCategories} 
            onChange={(key) => setChannelFilterKey(key)} 
            activeKey={channelFilterKey} // Dùng activeKey để highlight tab đang chọn
        />
        
        <TVChannelGrid 
            channels={channels} 
            filterKey={channelFilterKey} 
            onSelectChannel={setActiveChannel}
        />

      </div>
      <Footer />
    </div>
  ); 
}