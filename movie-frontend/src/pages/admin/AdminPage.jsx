import React, { useState, } from 'react';
// Kiểm tra lại đường dẫn import này cho đúng với máy bạn
import { useMovies } from '../../components/card 01/MovieContext';
import { useNavigate } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import { ArrowLeft, Save, UploadCloud, Film, Image as ImageIcon, Loader2, List, Trash2, Video, Tag } from 'lucide-react';
import { useAuth } from '../../components/admin/sigin/AuthContext.jsx';
import { toast } from '../../components/ui/toast';
import Navbar from '../../components/navbar/Navbar.jsx';
export default function AdminPage() {
  const { movies, addMovie, deleteMovie } = useMovies();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  
  // --- DANH SÁCH THỂ LOẠI CỐ ĐỊNH ---
  // Bạn muốn thêm thể loại nào thì viết vào đây
  const GENRES = [
    "Phim Mới",
    "Hàn Quốc",
    "Hành động",
    "Tình cảm",
    "Hoạt hình",
    "Kinh dị",
    "Khoa học viễn tưởng",
    "Hài hước",
    "Tâm lý",
    "Cổ trang",
    "Gia Đình"
  ];

  const [formData, setFormData] = useState({
    title: '', 
    duration: '120 phút', 
    rating: 5, 
    genre: '', // Để rỗng ban đầu để bắt buộc chọn
    episodes: 16
  });

  const [posterFile, setPosterFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [trailerFile, setTrailerFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  
   
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handlePosterChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPosterFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleVideoChange = (e) => {
    if (e.target.files[0]) setVideoFile(e.target.files[0]);
  };

  const handleTrailerChange = (e) => {
    if (e.target.files[0]) setTrailerFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validate: Bắt buộc chọn thể loại
    if (!formData.title || !posterFile) return alert("Thiếu tên hoặc ảnh bìa!");
    if (!formData.genre) return alert("Vui lòng chọn thể loại phim!");

    setIsLoading(true);
    
    const success = await addMovie(formData, posterFile, videoFile, trailerFile);
    setIsLoading(false);
    
    if (success) {
      toast("Thêm phim thành công!");
      // Reset form
      setFormData({ title: '', duration: '120 phút', rating: 5, genre: '', episodes: 16 });
      setPosterFile(null);
      setVideoFile(null);
      setTrailerFile(null);
      setPreviewUrl(null);
      
      // Reset input file
      document.querySelectorAll('input[type="file"]').forEach(input => input.value = "");
    }
  };
  
  console.log("👉 User hiện tại là:", user);

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-6 font-sans">
      <Navbar />
      <div className="max-w-7xl mt-2 mx-auto flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-red-600 flex items-center gap-2">
           <Film size={28}/> Trang Quản Trị
        </h1>
        <button onClick={() => navigate('/')} className="text-gray-400 hover:text-white flex items-center gap-2 border border-gray-700 px-3 py-1 rounded-lg transition-colors">
           <ArrowLeft size={18} /> Về Trang Chủ
        </button>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* CỘT TRÁI: FORM NHẬP */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl shadow-xl">
             <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-blue-400">
               <UploadCloud size={20}/> Nhập Thông Tin
             </h2>
             
             <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Tên phim */}
                <div>
                  <label className="text-xs font-bold text-gray-500">Tên Phim <span className="text-red-500">*</span></label>
                  <input name="title" value={formData.title} onChange={handleChange} 
                    className="w-full bg-neutral-800 border-none rounded p-3 mt-1 text-white focus:ring-1 focus:ring-blue-500 outline-none" placeholder="Nhập tên phim..." />
                </div>

                {/* Upload 3 File */}
                <div className="space-y-3">
                    {/* Ảnh Bìa */}
                    <label className="cursor-pointer bg-neutral-800 p-3 rounded border border-dashed border-gray-600 hover:border-blue-500 flex items-center gap-3 transition-colors">
                        {previewUrl ? <img src={previewUrl} className="w-10 h-14 object-cover rounded"/> : <ImageIcon className="text-blue-500 w-8 h-8"/>}
                        <div className="flex-1">
                           <span className="text-xs font-bold text-blue-400 block">Chọn Ảnh Bìa *</span>
                           <span className="text-[10px] text-gray-400 truncate block">{posterFile ? posterFile.name : "Chưa chọn file"}</span>
                        </div>
                        <input type="file" accept="image/*" onChange={handlePosterChange} className="hidden" />
                    </label>

                    {/* Trailer */}
                    <label className="cursor-pointer bg-neutral-800 p-3 rounded border border-dashed border-gray-600 hover:border-yellow-500 flex items-center gap-3 transition-colors">
                        <Video className={`w-8 h-8 ${trailerFile ? 'text-yellow-500' : 'text-gray-500'}`}/>
                        <div className="flex-1">
                           <span className="text-xs font-bold text-yellow-500 block">Chọn Trailer (MP4)</span>
                           <span className="text-[10px] text-gray-400 truncate block">{trailerFile ? trailerFile.name : "Không bắt buộc"}</span>
                        </div>
                        <input type="file" accept="video/*" onChange={handleTrailerChange} className="hidden" />
                    </label>

                    {/* Phim Gốc */}
                    <label className="cursor-pointer bg-neutral-800 p-3 rounded border border-dashed border-gray-600 hover:border-green-500 flex items-center gap-3 transition-colors">
                        <Film className={`w-8 h-8 ${videoFile ? 'text-green-500' : 'text-gray-500'}`}/>
                        <div className="flex-1">
                           <span className="text-xs font-bold text-green-400 block">Chọn Phim Gốc (MP4)</span>
                           <span className="text-[10px] text-gray-400 truncate block">{videoFile ? videoFile.name : "Không bắt buộc"}</span>
                        </div>
                        <input type="file" accept="video/*" onChange={handleVideoChange} className="hidden" />
                    </label>
                </div>

                {/* Các input nhỏ */}
                <div className="grid grid-cols-2 gap-3">
                   
                   {/* --- ĐỔI INPUT THÀNH SELECT (MENU CHỌN) --- */}
                   <div className="col-span-2">
                      <label className="text-[10px] text-gray-500 font-bold flex items-center gap-1">
                        <Tag size={12}/> THỂ LOẠI <span className="text-red-500">*</span>
                      </label>
                      <select 
                        name="genre" 
                        value={formData.genre} 
                        onChange={handleChange} 
                        className="w-full bg-neutral-800 rounded p-2 text-sm outline-none text-white border border-transparent focus:border-blue-500 mt-1 cursor-pointer"
                      >
                        <option value="">-- Chọn thể loại --</option>
                        {GENRES.map((g) => (
                           <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                   </div>
                   
                   {/* Các trường số */}
                   <div>
                      <label className="text-[10px] text-gray-500 font-bold">Thời lượng</label>
                      <input name="duration" value={formData.duration} onChange={handleChange} className="w-full bg-neutral-800 rounded p-2 text-sm text-center outline-none"/>
                   </div>
                   <div>
                      <label className="text-[10px] text-gray-500 font-bold">Rating</label>
                      <input name="rating" type="number" step="0.1" value={formData.rating} onChange={handleChange} className="w-full bg-neutral-800 rounded p-2 text-sm text-center outline-none"/>
                   </div>
                </div>

                <button type="submit" disabled={isLoading} className="w-full bg-red-600 hover:bg-red-700 py-3 rounded font-bold flex justify-center gap-2 disabled:bg-gray-600 shadow-lg shadow-red-900/20 transition-all mt-2">
                  {isLoading ? <Loader2 className="animate-spin"/> : <Save size={18}/>} {isLoading ? "Đang Upload..." : "Lưu Phim"}
                </button>
             </form>
          </div>
        </div>

        {/* CỘT PHẢI: DANH SÁCH */}
        <div className="lg:col-span-7">
           <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl shadow-xl h-full flex flex-col">
              <div className="flex justify-between items-center mb-4 border-b border-gray-800 pb-2">
                 <h2 className="text-xl font-bold flex items-center gap-2 text-green-400">
                   <List size={20}/> Danh Sách ({movies.length})
                 </h2>
              </div>
              
              <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar max-h-[600px]">
                 {movies.length === 0 ? (
                    <p className="text-gray-500 text-center mt-10">Chưa có phim nào.</p>
                 ) : (
                    <div className="space-y-3">
                       {movies.map((movie) => (
                          <div key={movie.id} className="flex items-center gap-4 bg-black/40 p-3 rounded-lg border border-transparent hover:border-gray-700 transition group">
                             <div className="w-12 h-16 bg-gray-800 rounded overflow-hidden flex-shrink-0">
                                <img src={movie.trailerUrl} alt="" className="w-full h-full object-cover" />
                             </div>
                             <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-sm text-white truncate">{movie.title}</h3>
                                {/* Hiển thị thể loại nổi bật */}
                                <p className="text-xs text-blue-400 font-semibold">{movie.genre}</p>
                                <p className="text-[10px] text-gray-500">{movie.duration} • {movie.rating}⭐</p>
                             </div>
                             <button onClick={() => deleteMovie(movie.id)} className="p-2 text-gray-500 hover:text-red-500 bg-neutral-800 hover:bg-red-500/10 rounded-full transition">
                                <Trash2 size={16} />
                             </button>
                          </div>
                       ))}
                    </div>
                 )}
              </div>
           </div>
        </div>

      </div>
    </div>
  );
}