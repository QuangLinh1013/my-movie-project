// pages/LoginPage.jsx
import React from "react";
import AuthLayout from "@/components/admin/sigin/AuthLayout.jsx";
import { LoginForm } from "@/components/login-form";
import { Link } from "react-router-dom"; // Ví dụ dùng react-router

export default function LoginPage() {
  return (
    <AuthLayout title="MovieFlix">
      <LoginForm />
      {/* Link chuyển sang trang đăng ký */}
     <div className="text-center text-sm mt-2">
                 Đã có tài khoản?{" "}
                 <Link to="/register" className="text-blue-600 hover:underline font-medium">
                     Đăng kí ngay
                 </Link>
             </div>
    </AuthLayout>
  );
}