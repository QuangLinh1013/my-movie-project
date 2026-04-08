import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
// 👇 Kiểm tra đúng đường dẫn file axiosClient của bạn
import api from '../utils/axiosClient.js'; 
import { useAuth } from "./admin/sigin/AuthContext.jsx"
import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import GoogleLoginButton from "./admin/sigin/google/GoogleLoginButton.jsx"
import { toast } from '@/components/ui/toast'

export function LoginForm({ className, ...props }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)
 
    try {
      // ✅ SỬA 1: Dùng 'api.post' thay vì 'fetch'
      // - Tự động gửi/nhận Cookie HttpOnly
      // - Tự động dùng baseURL (không cần gõ http://localhost:8080)
      const response = await api.post("/users/login", { 
          username: username,
          password: password 
      });

      // Axios trả về dữ liệu trong response.data
      const data = response.data;

      // ✅ SỬA 2: Bỏ đoạn lưu accessToken vào LocalStorage
      // localStorage.setItem("accessToken", data.token); <--- XÓA DÒNG NÀY

      // ✅ SỬA 3: Chỉ lưu thông tin User để hiện thị UI
      // (Backend của bạn có thể trả về data.data hoặc data.user, check kỹ nhé)
      const userInfo = data.data || data.user || data; 

      const userDataContext = { 
          username: userInfo.username, 
          id: userInfo.id,
          role: userInfo.role,
          avatar: userInfo.avatar
          // token: data.token <-- KHÔNG CẦN LƯU TOKEN Ở ĐÂY NỮA
      }
      
      // Lưu user info vào context và local (để F5 không mất tên)
      login(userDataContext);

      toast("Đăng nhập thành công!", { type: "success" });

      // Điều hướng
      if (userInfo.role === 'Admin' || userInfo.role === 'admin') {
          navigate("/"); 
      } else {
          navigate("/"); 
      }

    } catch (err) {
      console.error(err);
      // Axios ném lỗi vào err.response
      const msg = err.response?.data?.message || "Lỗi kết nối hoặc sai thông tin.";
      setError(msg);
    } finally {
      setLoading(false)
    }
  }

 const handleGoogleLogin = async (googleAccessToken) => {
    try {
        console.log("🚀 Đang gửi token Google xuống Backend...");

        const res = await api.post('/users/auth/google', { 
            token: googleAccessToken 
        });

        // 👇 1. LOG RA XEM BACKEND TRẢ VỀ CÁI GÌ (F12 -> Console để xem)
        console.log("📦 Backend Response:", res.data);

        const serverData = res.data;

        // 👇 2. BẮT DÍNH DỮ LIỆU (Logic kiên cố nhất)
        // - Ưu tiên 1: serverData.data (Nếu Controller trả về json({ data: ... }))
        // - Ưu tiên 2: serverData.user (Nếu Controller trả về json({ user: ... }))
        // - Ưu tiên 3: serverData (Nếu trả về thẳng object)
        const userInfo = serverData.data || serverData.user || serverData || {};

        // Kiểm tra xem đã lấy đúng cục user chưa
        console.log("👤 UserInfo trích xuất được:", userInfo);

        if (!userInfo.id) {
            throw new Error("Không tìm thấy thông tin User trong phản hồi từ Server");
        }

        const userDataContext = {
            username: userInfo.username || userInfo.name || '',
            id: userInfo.id || userInfo._id,
            role: userInfo.role || 'User',
            
            // 👇 3. LẤY ẢNH (Bắt cả trường hợp 'avatar' hoặc 'picture')
            avatar: userInfo.avatar || userInfo.picture || '', 
        };

        console.log("💾 Đang lưu vào Context:", userDataContext);

        // Lưu info user để hiển thị
        login(userDataContext);

        toast('Đăng nhập Google thành công!', { type: 'success', duration: 3000 });
        navigate('/');
      
    } catch (error) {
        console.error("❌ Lỗi Google Login:", error);
        const msg = error.response?.data?.message || "Lỗi đăng nhập Google";
        alert(msg);
    }
};

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Đăng nhập hệ thống</h1>
        </div>

        {/* Username */}
        <Field>
          <FieldLabel htmlFor="username">Username</FieldLabel>
          <Input
            id="username"
            type="text"
            placeholder="Username..."
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </Field>

        {/* Password */}
        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <a href="#" className="ml-auto text-sm underline-offset-4 hover:underline">
            forgot password?
            </a>
          </div>
          <Input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>

        {/* Error message */}
        {error && (
          <div className=" text-sm text-red-500 text-center">
            {error}
          </div>
        )}

        {/* Submit */}
        <Field>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Đang xử lý..." : "Đăng Nhập"}
          </Button>
        </Field>

        <FieldSeparator>Or continue with</FieldSeparator>

        {/* Google login */}
        <GoogleLoginButton onLoginSuccess={handleGoogleLogin} />
      </FieldGroup>
    </form>
  )
}