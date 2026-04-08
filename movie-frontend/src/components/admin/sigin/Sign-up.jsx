import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import React, { useState } from "react"
import { useNavigate, Link } from "react-router-dom" 
import GoogleLoginButton from "../../admin/sigin/google/GoogleLoginButton.jsx"
import { useAuth } from "../../admin/sigin/AuthContext.jsx"
import { toast } from '@/components/ui/toast'
export function RegisterForm({ className, ...props }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("") 
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false) // Thêm trạng thái loading
  const navigate = useNavigate()
  const { login } = useAuth()
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    const cleanUsername = username.trim(); 

    // --- BƯỚC 2: Kiểm tra Username ---
    if (cleanUsername.length < 3) {
        setError("Tên tài khoản phải có ít nhất 3 ký tự!")
        return
    }

    // (Tùy chọn) Kiểm tra không dấu cách ở giữa, không ký tự đặc biệt
    // Chỉ cho phép chữ cái, số và dấu gạch dưới
    const regex = /^[a-zA-Z0-9_]+$/;
    if (!regex.test(cleanUsername)) {
        setError("Tên tài khoản không được chứa dấu cách hoặc ký tự đặc biệt!")
        return
    }
    if (password.length < 8) {
        setError("Mật khẩu phải có ít nhất 8 ký tự!")
        return
    }
    // 1. Kiểm tra mật khẩu khớp
    if (password !== confirmPassword) {
        setError("Mật khẩu nhập lại không khớp!")
        return
    }

    setLoading(true)

    try {
      // 2. GỌI API (Lưu ý: Đổi port 8080 -> 3000 cho khớp backend)
      const response = await fetch("http://localhost:8080/users/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
            username: cleanUsername, 
            password: password,
            role: "User" // <--- QUAN TRỌNG: Chỉ định rõ đây là User thường
        }),
      })

      const data = await response.json()

      if (response.ok) {
        toast("Đăng ký thành công! Bạn có thể đăng nhập ngay bây giờ.");
        navigate("/login") 
      } else {
        // Xử lý lỗi trùng lặp (409) hoặc lỗi khác
        setError(data.message || "Đăng ký thất bại.")
      }
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError("Không thể kết nối tới máy chủ (Backend chưa bật?)")
    } finally {
        setLoading(false)
    }
  }
  const handleGoogleLogin = async (accessToken) => {
      try {
        console.log("Access Token từ Google:", accessToken);
  
        // Gửi token xuống Backend
        const res = await fetch('http://localhost:8080/users/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token: accessToken }),
        });
  
        const data = await res.json();
  
        if (res.ok) {
          // --- 1. XỬ LÝ DỮ LIỆU ---
          // Chuẩn bị user object chuẩn
          const userInfo = data.data?.user || data.data || {};
          
          const userDataContext = {
            username: userInfo.username || userInfo.name || '',
            id: userInfo.id || userInfo._id,
            role: userInfo.role || 'User',
            avatar: userInfo.avatar || '', // Nên thêm avatar nếu có
            // Không cần lưu token vào object user này nếu đã lưu riêng, nhưng để cũng không sao
          };
  
          // --- 2. LƯU VÀO KHO (QUAN TRỌNG) ---
          if (data.data && data.data.accessToken) {
            localStorage.setItem('accessToken', data.data.accessToken);
          }
          
          // 👉 THÊM DÒNG NÀY: Để khi F5 trang web vẫn nhớ user là ai
          localStorage.setItem('user', JSON.stringify(userDataContext));
  
          // --- 3. CẬP NHẬT GIAO DIỆN NGAY LẬP TỨC ---
          try {
            // Hàm này sẽ đổi state global -> Header tự đổi tên -> Không cần reload trang
            login(userDataContext); 
          } catch (err) {
            console.warn('Không thể cập nhật context auth:', err);
          }
  
          toast('Đăng nhập thành công!', { type: 'success', duration: 3000 });
          navigate('/');
        } else {
          alert("Lỗi từ server: " + (data.message || "Không xác định"));
        }
      } catch (error) {
        console.error("Lỗi kết nối:", error);
        alert("Không thể kết nối đến Server");
      }
  };
  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <FieldGroup>
        

        {/* Username Field */}
        <Field>
          <FieldLabel htmlFor="user">User name</FieldLabel>
          <Input
            id="user"
            type="text"
            placeholder="Ví dụ: user123"
            required
            minLength={3}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </Field>

        {/* Password Field */}
        <Field>
          <FieldLabel htmlFor="password">Passwod</FieldLabel>
          <Input
            id="password"
            type="password"
            placeholder="Nhập mật khẩu..."
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>

        {/* Confirm Password Field */}
        <Field>
          <FieldLabel htmlFor="confirm-password">Confirm Password</FieldLabel>
          <Input
            id="confirm-password"
            type="password"
            placeholder="Nhập lại mật khẩu..."
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </Field>

        {/* Error message */}
        {error && (
          <div className=" text-red-600 text-sm text-center rounded">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <Field>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Đang xử lý..." : "Đăng Ký"}
          </Button>
        </Field>

        <FieldSeparator>Or continue with</FieldSeparator>
        
        {/* Nút Google */}
        <GoogleLoginButton onLoginSuccess={handleGoogleLogin} />

        {/* Link quay lại Login */}
        <div className="text-center text-sm mt-2">
            Đã có tài khoản?{" "}
            <Link to="/login" className="text-blue-600 hover:underline font-medium">
                Đăng nhập ngay
            </Link>
        </div>

      </FieldGroup>
    </form>
  )
}