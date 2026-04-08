# my-movie-project
Hệ thống web xem phim trực tuyến (Frontend &amp; Backend)

## 📸 Hình ảnh giao diện
| Trang Chủ | Kênh truyền hình |
| :---: | :---: |
| <img width="1891" height="1006" alt="Image" src="https://github.com/user-attachments/assets/35c31079-05df-41c5-b230-b2de42c85305" /> | <img width="1868" height="991" alt="Image" src="https://github.com/user-attachments/assets/c0567d0d-a4e0-46c1-88ee-9a6bf5921444" /> |

**Trình phát Video & Quản lý tài khoản:**
<img width="1901" height="1035" alt="Image" src="https://github.com/user-attachments/assets/86646e6c-f8f8-4fb1-81e1-fcbb08e309b5" />
<img width="1889" height="1037" alt="Image" src="https://github.com/user-attachments/assets/e42f9859-0f55-4dc8-a450-8cc5ba6d3e8e" />
<img width="1887" height="1013" alt="Image" src="https://github.com/user-attachments/assets/4ae1b972-beeb-4da5-b6da-41c4c6873358" />
<img width="1898" height="1024" alt="Image" src="https://github.com/user-attachments/assets/c0a6977d-396f-4ef8-a980-1ee3a894b7c2" />
MovieFlix là một dự án cá nhân được xây dựng nhằm cung cấp trải nghiệm xem phim trực tuyến mượt mà. Hệ thống cho phép người dùng duyệt danh sách phim, xem chi tiết, phát video và quản lý tài khoản cơ bản.

## 🚀 Cấu trúc dự án

Dự án được thiết kế theo mô hình **tách biệt giữa Frontend và Backend** để đảm bảo khả năng mở rộng, dễ bảo trì:

### 📂 Cơ cấu thư mục

```
my-movie-project/
├── movie-backend/          # Backend Node.js + Express
│   ├── src/
│   │   ├── app.js         # Cải hình ứng dụng Express
│   │   ├── controller/    # Xử lý logic HTTP requests
│   │   ├── service/       # Business logic
│   │   ├── repository/    # Tương tác với database
│   │   ├── router/        # Định tuyến API
│   │   ├── middleware/    # Authentication, validation
│   │   ├── model/         # Định nghĩa dữ liệu
│   │   └── config/        # Cấu hình (DB, Cloud, etc.)
│   ├── public/uploads/    # Lưu trữ file tải lên
│   ├── package.json       # Dependencies
│   └── index.js          # Entry point
│
└── movie-frontend/         # Frontend React + Vite
    ├── src/
    │   ├── components/    # React Components
    │   ├── pages/         # Trang chính
    │   ├── services/      # API calls
    │   ├── store/         # State management
    │   ├── hooks/         # Custom hooks
    │   ├── utils/         # Utility functions
    │   ├── routes/        # Routing
    │   ├── assets/        # Hình ảnh, biểu tượng
    │   └── socket/        # Real-time communication
    ├── public/            # Static files
    ├── vite.config.js     # Vite configuration
    └── package.json       # Dependencies
```

### 📌 Vai trò từng phần

* **Backend (`/movie-backend`)**: 
  - Xử lý logic phía server
  - Cung cấp RESTful API
  - Quản lý database (MySQL)
  - Upload files lên Cloudinary
  - Real-time notifications với Socket.io

* **Frontend (`/movie-frontend`)**: 
  - Xây dựng giao diện người dùng
  - Hiển thị danh sách phim & chi tiết
  - Trình phát video
  - Quản lý người dùng
  - Tương tác real-time

---

## ✨ Tính năng nổi bật

### 🎬 Quản lý nội dung
* **Danh sách phim/Trang chủ:** Hiển thị các phim phổ biến, mới cập nhật
* **Trang TV:** Xem danh sách các kênh truyền hình
* **Phim Chiếu Rạp:** Quản lý riêng các phim cinema mới nhất
* **Chi tiết phim:** Hiển thị thông tin đầy đủ (đạo diễn, diễn viên, tóm tắt, rating)
* **Lọc theo thể loại:** Tìm kiếm phim theo các thể loại (Tình cảm, Hành động, v.v.)
* **Trailer:** Xem trailer phim trước khi xem đầy đủ

### 👤 Quản lý tài khoản & Xác thực
* **Đăng ký / Đăng nhập:** Hệ thống JWT token + Cookie secure
* **Xác thực Google OAuth:** Đăng nhập nhanh với tài khoản Google
* **Quản lý hồ sơ:** Cập nhật thông tin cá nhân người dùng
* **Phân quyền:** Hỗ trợ các vai trò người dùng khác nhau

### 🎯 Tính năng cá nhân hóa
* **Lịch sử xem:** Theo dõi các phim đã xem gần đây
* **Danh sách \"Xem sau\":** Lưu phim để xem lần sau
* **Đề xuất nội dung:** Gợi ý phim dựa trên lịch sử xem
* **Thông báo:** Nhận thông báo về phim mới, cập nhật nội dung

### 🎥 Trình phát video
* **Hỗ trợ HLS:** Phát video chất lượng cao với HLS.js
* **Điều khiển dễ sử dụng:** Play/pause, tua nhanh, lùi lại, toàn màn hình
* **Lưu tiến độ:** Nhớ vị trí xem cuối cùng và tiếp tục từ đó
* **Tương thích:** Hoạt động trên các trình duyệt hiện đại

### 💬 Real-time & Thông báo
* **Socket.io:** Kết nối real-time cho cập nhật nội dung
* **Hệ thống thông báo:** Nhận thông báo từ hệ thống (phim mới, cập nhật, v.v.)
* **Thông báo cá nhân:** Admin có thể gửi thông báo đến người dùng cụ thể

### 🎨 Giao diện & Trải nghiệm
* **Dark mode:** Hỗ trợ chế độ tối
* **Responsive Design:** Tối ưu cho desktop, tablet, mobile
* **Tailwind CSS:** Giao diện hiện đại, tươi mới
* **Animate:** Hiệu ứng Framer Motion làm mượt mà

### 📤 Quản lý Media
* **Upload ảnh/video:** Lên Cloudinary CDN
* **Xử lý file:** Hỗ trợ nhiều định dạng video
* **Tối ưu CDN:** Tự động nén và tối ưu hóa ảnh/video

---

## 🛠️ Công nghệ sử dụng

### Backend
- **Node.js + Express** - Framework server
- **MySQL 2** - Cơ sở dữ liệu quan hệ
- **JWT (jsonwebtoken)** - Xác thực người dùng
- **Bcrypt** - Mã hóa mật khẩu
- **Cloudinary** - Lưu trữ media (ảnh/video)
- **Socket.io** - Real-time communication
- **Multer** - Xử lý upload file
- **CORS** - Cho phép yêu cầu từ frontend
- **Dotenv** - Quản lý biến môi trường
- **Google Auth Library** - OAuth2 authentication

### Frontend
- **React 19** - UI library
- **Vite** - Build tool nhanh
- **React Router** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Framer Motion** - Animation
- **React Player / HLS.js** - Video playback
- **Socket.io Client** - Real-time client
- **Shadcn UI / Radix UI** - Component library
- **Lucide React** - Icons
- **React Hot Toast / Sonner** - Notifications
- **Google OAuth** - Login with Google
- **Swiper** - Carousel/Slider
- **Date-fns** - Date utilities

---

## ⚙️ Hướng dẫn cài đặt & Chạy tại Local

### Yêu cầu hệ thống
- Node.js >= 14.x
- npm hoặc yarn
- MySQL Server
- Cloudinary Account (cho upload media)
- Google OAuth Credentials (cho đăng nhập Google)

### 1. Clone dự án

```bash
git clone https://github.com/QuangLinh1013/MovieFlix-Project.git
cd my-movie-project
```

### 2. Cài đặt & chạy Backend

```bash
cd movie-backend

# Cài đặt dependencies
npm install

# Tạo file .env (copy từ .env.example nếu có)
# Thêm các biến môi trường:
# DATABASE_HOST=localhost
# DATABASE_USER=root
# DATABASE_PASSWORD=your_password
# DATABASE_NAME=movie_db
# JWT_SECRET=your_secret_key
# CLOUDINARY_NAME=your_cloudinary_name
# CLOUDINARY_API_KEY=your_api_key
# CLOUDINARY_API_SECRET=your_api_secret
# GOOGLE_CLIENT_ID=your_google_client_id
# GOOGLE_CLIENT_SECRET=your_google_client_secret

# Chạy server phát triển
npm run dev    # Sử dụng nodemon (tự reload)
# hoặc
npm start      # Chạy bình thường

# Server sẽ chạy tại: http://localhost:5000
```

### 3. Cài đặt & chạy Frontend

```bash
cd ../movie-frontend

# Cài đặt dependencies
npm install

# Tạo file .env.local
# VITE_API_URL=http://localhost:5000

# Chạy phía frontend
npm run dev

# Frontend sẽ chạy tại: http://localhost:5173
```

### 4. Thiết lập Database

Tạo database MySQL và chạy các migration:

```sql
CREATE DATABASE movie_db;
USE movie_db;

-- Bạn có thể import file SQL từ dự án nếu có
-- hoặc sử dụng ORM/migration tool
```

---

## 📡 API Endpoints

### Authentication
- `POST /users/register` - Đăng ký tài khoản mới
- `POST /users/login` - Đăng nhập
- `POST /users/logout` - Đăng xuất
- `POST /users/google-auth` - Đăng nhập Google
- `GET /users/profile` - Lấy thông tin người dùng (cần JWT)
- `PUT /users/update` - Cập nhật thông tin người dùng

### Movies
- `GET /movies` - Danh sách tất cả phim
- `GET /movies/:id` - Chi tiết một phim
- `POST /movies` - Tạo phim mới (Admin)
- `PUT /movies/:id` - Cập nhật phim (Admin)
- `DELETE /movies/:id` - Xóa phim (Admin)
- `GET /movies/search?type=genre` - Lọc phim theo thể loại

### TV Series
- `GET /tv` - Danh sách kênh TV
- `GET /tv/:id` - Chi tiết kênh TV
- `POST /tv` - Tạo kênh mới (Admin)

### Cinema Movies
- `GET /movies1` - Danh sách phim chiếu rạp
- `GET /movies1/:id` - Chi tiết phim chiếu rạp

### Watch History
- `GET /history/:userId` - Lịch sử xem
- `POST /history` - Thêm vào lịch sử
- `DELETE /history/:id` - Xóa khỏi lịch sử

### Watch Later
- `GET /watch-later/:userId` - Danh sách xem sau
- `POST /watch-later` - Thêm vào xem sau (toggle)
- `DELETE /watch-later/:id` - Xóa khỏi xem sau

### Trailers
- `GET /trailer` - Danh sách trailer
- `POST /trailer` - Thêm trailer (Admin)

### Notifications
- `GET /notifications1/:userId` - Lấy thông báo
- `POST /notifications1` - Gửi thông báo (Admin)
- `PUT /notifications1/:id` - Đánh dấu đã đọc
- `DELETE /notifications1/:id` - Xóa thông báo

---

## 📊 Cấu trúc Database

### Main Tables
- **users** - Thông tin người dùng (username, email, password)
- **movies** - Danh sách phim chính
- **tv_channels** - Kênh truyền hình
- **cinema_movies** - Phim chiếu rạp
- **trailers** - Trailer phim
- **watch_history** - Lịch sử xem
- **watch_later** - Danh sách xem sau
- **notifications** - Thông báo hệ thống
- **user_ratings** - Rating của người dùng
- **genres** - Thể loại phim

---

## 🚀 Development Workflow

### Frontend Development
1. Chạy `npm run dev` để khởi động Vite dev server
2. Hot Module Replacement (HMR) tự động reload khi bạn sửa code
3. Build production: `npm run build`
4. Preview build: `npm run preview`

### Backend Development
1. Chạy `npm run dev` với nodemon
2. Nodemon tự động reload khi bạn sửa file .js
3. Tất cả requests đều được log trong console

### Testing
- Sử dụng Postman hoặc Insomnia để test API
- File `test_socket.html` để test real-time socket connection

---

## 🔒 Bảo mật

- **JWT Authentication:** Token được lưu trong HttpOnly Cookie
- **Password Hashing:** Bcrypt mã hóa mật khẩu
- **CORS Protection:** Chỉ cho phép request từ frontend domain
- **Input Validation:** Kiểm tra dữ liệu đầu vào
- **Environment Variables:** Giữ secret keys trong .env

---

## 📝 Cấu hình Environment Variables

Tạo file `.env` trong thư mục backend:

```
# Database
DATABASE_HOST=localhost
DATABASE_USER=root
DATABASE_PASSWORD=your_password
DATABASE_NAME=movie_db
DATABASE_PORT=3306

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your_very_secret_key_here

# Cloudinary
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

---

## 🐛 Troubleshooting

### CORS Error
- Đảm bảo `CORS origin` trong backend khớp với frontend URL
- Kiểm tra `credentials: true` trong axios config

### Database Connection Failed
- Kiểm tra MySQL service đang chạy
- Xác minh tên database, user, password
- Tạo database nếu chưa tồn tại

### JWT Token Expired
- Token mặc định hết hạn sau 24 giờ
- Đăng nhập lại để lấy token mới

### Video Playback Issues
- Đảm bảo video được upload lên Cloudinary
- Kiểm tra HLS.js version tương thích
- Thử xóa cache và reload browser

---

## 🌟 Những tính năng có thể thêm trong tương lai

- [ ] Tìm kiếm nâng cao với filter/sort
- [ ] Hệ thống comment & review phim
- [ ] Xếp hạng sao ( từ 1-5)
- [ ] Danh sách yêu thích (Favorites)
- [ ] Download video để xem offline
- [ ] Subtitles/Caption support
- [ ] Multiple language support (i18n)
- [ ] Admin Dashboard
- [ ] Mô phỏng thanh toán
- [ ] Social sharing

---

## 👥 Tác giả

**MovieFlix Project** - Một dự án học tập về xây dựng ứng dụng streaming phim full-stack.

---

## 📄 Giấy phép

Dự án này được cấp phép dưới MIT License. Xem file [LICENSE](LICENSE) để biết chi tiết.
