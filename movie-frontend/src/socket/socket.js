// src/socket.js
import { io } from "socket.io-client";

const URL = "http://localhost:8080"; 

export const socket = io(URL, {
    autoConnect: false, // Khoan hãy kết nối, đợi đăng nhập xong mới kết nối
    withCredentials: true // Để nhận cookie nếu cần
});