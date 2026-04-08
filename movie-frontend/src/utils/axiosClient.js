// src/api/axiosClient.js
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080', 
    withCredentials: true // 👈 Giữ nguyên dòng này
});

// 👇 TÌM ĐOẠN CODE TƯƠNG TỰ THẾ NÀY VÀ XÓA NÓ ĐI 👇
/*
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('accessToken'); // ❌ Không còn token ở đây nữa
    if (token) {
        config.headers.Authorization = `Bearer ${token}`; 
    }
    return config;
});
*/
// 👆 XÓA HẾT ĐOẠN TRÊN 👆

export default api;