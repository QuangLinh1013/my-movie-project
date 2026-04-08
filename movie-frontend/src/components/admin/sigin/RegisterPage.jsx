// pages/RegisterPage.jsx
import React from "react";
import AuthLayout from "@/components/admin/sigin/AuthLayout.jsx";

import { Link } from "react-router-dom";
import { RegisterForm } from "@/components/admin/sigin/Sign-up.jsx";

export default function RegisterPage() {
  return (
    <AuthLayout title="Đăng ký tài khoản">
      <RegisterForm />
      {/* Link quay lại trang đăng nhập */}
      
    </AuthLayout>
  );
}