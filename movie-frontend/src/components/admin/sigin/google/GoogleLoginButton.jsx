import React from 'react';
import { useGoogleLogin } from '@react-oauth/google';
// Import các component UI của bạn (Field, Button)
// Nếu bạn dùng Shadcn/ui thì import đường dẫn cho đúng nhé
import { Button } from '@/components/ui/button'; 
// import { Field } from ... (Nếu Field là div thì thay bằng div)

const GoogleLoginButton = ({ onLoginSuccess }) => {
  
  // Hook của Google dành cho nút tự chế
  const login = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      // Khi Google trả về Access Token thành công
      // Gọi hàm callback để trang cha (Login Page) xử lý tiếp
      onLoginSuccess(tokenResponse.access_token);
    },
    onError: () => {
      console.log('Login Failed');
    },
    prompt: 'select_account',
  });

  return (
    <div className="w-full">
      <Button 
        variant="outline" 
        type="button" 
        onClick={() => login()} // Kích hoạt popup Google khi click
        className="w-full flex gap-2 items-center justify-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="20" height="20">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.31 1.46 8.24 2.69l6.13-6.13C34.91 2.63 29.83 0 24 0 14.74 0 7.06 5.47 3.58 13.39l7.15 5.55C12.09 13.42 17.45 9.5 24 9.5z"/>
            <path fill="#34A853" d="M46.98 24.5c0-1.63-.15-3.18-.42-4.68H24v9.03h12.94c-.56 2.88-2.24 5.32-4.77 6.97l7.28 5.64C43.79 37.44 46.98 31.49 46.98 24.5z"/>
            <path fill="#FBBC05" d="M10.73 28.94A14.47 14.47 0 0 1 9.5 24c0-1.7.29-3.35.8-4.94l-7.15-5.55A23.93 23.93 0 0 0 0 24c0 3.83.92 7.45 2.53 10.64l8.2-5.7z"/>
            <path fill="#4285F4" d="M24 48c6.48 0 11.91-2.13 15.88-5.82l-7.28-5.64c-2.02 1.35-4.63 2.16-7.78 2.16-6.55 0-12.11-3.93-14.34-9.46l-8.2 5.7C7.06 42.53 14.74 48 24 48z"/>
        </svg>
        Đăng Nhập Bằng Google
      </Button>
    </div>
  );
};

export default GoogleLoginButton;