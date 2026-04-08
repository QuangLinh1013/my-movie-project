import React from "react";
import { useEffect } from 'react';
import "./App.css";
import "./input.css";
// import Home from "./components/admin/sigin/Home";
import { AuthProvider } from "./components/admin/sigin/AuthContext.jsx";
import { Routes, Route, Navigate } from "react-router-dom";
import LoginModal from "./components/admin/sigin/LoginModal.jsx";
import Home from "./components/Home/home.jsx";
import MovieDetail from "./pages/movieDetail/MovieDetail.jsx";
import Home3 from "./components/card 03/Home3"
import Footer from "./components/footer/Footer.jsx";
import TV from "./components/navbar/truyenhinh/TV.jsx";
import NavBar from "./components/navbar/NavBar.jsx";
import SlideMovie1 from "./components/card 01/Slidemovie1.jsx";
import { MovieProvider } from "./components/card 01/MovieContext.jsx";
import AdminPage from "./pages/admin/AdminPage.jsx";
import GenrePage from "./pages/genre/GenrePage.jsx";
import RegisterPage from "./components/admin/sigin/RegisterPage.jsx";
import UserDashboard from "./pages/admin/UserDashboard.jsx";
import AdminRoute from "./pages/admin/AdminRoute.jsx";
import Banner from "./components/Home/Banner.jsx";
import ChannelManager from "./pages/admin/ChannelManager.jsx";
import AccountSettings from "./pages/admin/account/AccountSettings.jsx";
import SearchPage from "./components/ui/shadcn-io/navbar-03/SearchPage.jsx";
import Slider from "./components/navbar/phimchieurap/Slider.jsx";
import {MovieProvider1 } from "./components/navbar/phimchieurap/moviecontext1.jsx";
import Adminaddmovie from "./pages/admin/Adminaddmovie.jsx";
import RemoveMovie from "./pages/admin/RemoveMovie.jsx";
import HistoryPage from "./pages/admin/account/component/historry/HistoryPage.jsx";
import WatchLaterPage from './pages/admin/account/component/watch-layter/WatchLaterPage.jsx';
import Adminaddtrailer from "./pages/admin/addTrailer.jsx";
import {socket} from "./socket/socket.js";
import { ToastContainer, toast } from 'react-toastify';
import AdminSendNotification from "./pages/admin/Admin.notificationBell";
import 'react-toastify/dist/ReactToastify.css';

function App() {
      useEffect(() => {
    // 1. KẾT NỐI SOCKET
    // Chỉ kết nối khi có User đăng nhập (Kiểm tra localStorage hoặc Context)
    const user = JSON.parse(localStorage.getItem('user')); // Ví dụ bạn lưu user ở đây
    
    if (user) {
      socket.auth = { userId: user.id }; // Gửi ID lên để Server biết ai là ai
      socket.connect();
      
      // Join vào room để nhận thông báo riêng
      socket.emit("joinRoom", user.id);
    }

    // 2. LẮNG NGHE SỰ KIỆN TỪ SERVER
    function onNotification(data) {
       console.log("🔔 Có thông báo mới:", data);
       
       // Hiển thị popup đẹp mắt
       toast.info(`📢 ${data.title}: ${data.message}`, {
         onClick: () => {
            // Nếu có link thì bấm vào chuyển trang
            if(data.link) window.location.href = data.link; 
         }
       });
    }

    // Đăng ký sự kiện
    socket.on("getNotification", onNotification);

    // 3. DỌN DẸP KHI THOÁT
    return () => {
      socket.off("getNotification", onNotification);
      socket.disconnect();
    };
  }, []);
  return (
    
    <MovieProvider>
      <MovieProvider1 >
    <AuthProvider>
    <ToastContainer 
              position="top-right" 
              autoClose={5000} 
              style={{ zIndex: 99999999 }} 
          />
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/login" element={<LoginModal />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/genre/:id" element={<GenrePage />} />
        <Route path="/tv" element={<TV />} />
        <Route path="/movie/:slug" element={<MovieDetail />} />
        <Route path="/account" element={<AccountSettings />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/watchlater" element={<WatchLaterPage />} />
        {/* //admin route */}
        <Route element={<AdminRoute />}>
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/adminss" element={<UserDashboard />} />
        <Route path="/channel" element={<ChannelManager />} />
        <Route path="/addmovie" element={<Adminaddmovie />} />
        <Route path="/xoa" element={<RemoveMovie />} />
        <Route path="/addtrailer" element={<Adminaddtrailer />} />
        <Route path="/notification" element={<AdminSendNotification />} />
        
        </Route>
        <Route
          path="/home"
          element={
            <>
              <Home />
              
              {/* <SlideMovie1 
              category="Hàn Quốc" 
              title="Phim Hàn Quốc Mới Cập Nhật"
              />
              <Banner />
              <SlideMovie1 
              category="Hành động" 
              title="Phim Hành Động Bom Tấn"
              />
              <SlideMovie1 
              category="Tình cảm" 
              title="Phim Tình Cảm Mới Cập Nhật"
              /> */}
              <Slider 
              category="Gia Đình" 
              title="Phim Gia Đình Mới Cập Nhật" 
            />
             <Slider 
              category="Tình cảm" 
              title="Phim Tình Cảm Mới Cập Nhật" 
            />
             <Slider 
              category="Hài hước" 
              title="Phim Hài Mới Cập Nhật" 
            />
              <Home3 />

              {/* <SlideMovie1 
              category="Hoạt hình" 
              title="Phim Hoạt hình Mới Cập Nhật"
              />

              <SlideMovie1 
              category="Kinh dị" 
              title="Phim Kinh dị Mới Cập Nhật"
              />
              <SlideMovie1 
              category="Khoa học viễn tưởng" 
              title="Phim Khoa học viễn tưởng"
              />
              <SlideMovie1 
              category="Gia Đình" 
              title="Phim Gia Đình Mới Cập Nhật"
              />
               <Banner />
              <SlideMovie1 
              category="Hài hước" 
              title="Phim Hài Mới Cập Nhật"
              />
              <SlideMovie1 
              category="Cổ trang" 
              title="Phim Cổ trang Trung Quốc"
              /> */}
              <Slider 
              category="Kinh dị" 
              title="Phim Kinh Dị Mới Cập Nhật" 
            />
             <Slider 
              category="Hành động" 
              title="Phim Hành Động Mới Cập Nhật" 
            />
            < Banner />
             <Slider 
              category="Hàn Quốc" 
              title="Phim Hàn Quốc Mới Cập Nhật" 
            />
             <Slider 
              category="Bom tấn" 
              title="Phim Bom Tấn Mới Cập Nhật" 
            />
              <Footer />
            </>
          }
        />
        
        <Route
          path="/chieurap"
          element={
            <>
              <NavBar />
             <div className="pt-30">{
             /* add top padding so fixed NavBar doesn't overlap content */
             }
            
             <Slider 
              category="Gia Đình" 
              title="Phim Gia Đình Mới Cập Nhật" 
            />
             <Slider 
              category="Tình cảm" 
              title="Phim Tình Cảm Mới Cập Nhật" 
            />
             <Slider 
              category="Hài hước" 
              title="Phim Hài Mới Cập Nhật" 
            />
            <Slider 
              category="Kinh dị" 
              title="Phim Kinh Dị Mới Cập Nhật" 
            />
             <Slider 
              category="Hành động" 
              title="Phim Hành Động Mới Cập Nhật" 
            />
             <Slider 
              category="Hàn Quốc" 
              title="Phim Hàn Quốc Mới Cập Nhật" 
            />
             <Slider 
              category="Bom tấn" 
              title="Phim Bom Tấn Mới Cập Nhật" 
            />
            </div>
            <Footer />
            </>
          }
        />
        
      </Routes>
      
    </AuthProvider>
    </MovieProvider1>
    </MovieProvider>
  );
}
export default App;
