import React, { useState } from 'react';
import { 
  Upload, Film, Link as LinkIcon, Clock, 
  Type, FileText, CheckCircle, Loader2, Image as ImageIcon,
  Star // <--- 1. Thêm icon Star
} from 'lucide-react';
import { toast } from '../../components/ui/toast';
import Navbar from '../../components/navbar/Navbar.jsx';
const AddMovie = () => {
  const [formData, setFormData] = useState({
    title: '',
    m3u8_url: '',
    genre: '',
    duration: '',
    description: '',
    rating: '', // <--- 2. Thêm state rating
    is_vip: false,
  });

  const [posterFile, setPosterFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPosterFile(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('m3u8_url', formData.m3u8_url);
      data.append('genre', formData.genre);
      data.append('duration', formData.duration);
      data.append('description', formData.description);
      
      // <--- 3. Gửi rating lên server
      data.append('rating', formData.rating || 0); 
      
      data.append('is_vip', formData.is_vip ? 1 : 0);

      if (posterFile) {
        data.append('poster', posterFile);
      }

      const res = await fetch('http://localhost:8080/movies1/add', {
        method: 'POST',
        body: data,
      });

      const result = await res.json();

      if (res.ok) {
        toast("🎉 Thêm phim thành công!");
        setFormData({
          title: '', m3u8_url: '', genre: '', 
          duration: '', description: '', rating: '', is_vip: false 
        });
        setPosterFile(null);
        setPreviewImage(null);
      } else {
        alert("⚠️ Lỗi: " + result.message);
      }

    } catch (error) {
      console.error("Lỗi:", error);
      alert("❌ Lỗi kết nối!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 flex justify-center items-start">
      <Navbar />
      <div className="w-full mt-10 max-w-5xl bg-[#141414] rounded-2xl border border-neutral-800 shadow-2xl overflow-hidden">
        
        <div className="bg-gradient-to-r from-red-900/30 to-transparent p-8 border-b border-neutral-800">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Film className="w-8 h-8 text-red-600" />
            Thêm Phim Mới
          </h2>
        </div>

        <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* CỘT TRÁI: UPLOAD ẢNH */}
          <div className="lg:col-span-1 space-y-4">
            <label className="block text-sm font-semibold text-neutral-300">Ảnh Poster (*)</label>
            <div className={`relative w-full aspect-[2/3] rounded-xl border-2 border-dashed flex flex-col items-center justify-center transition-all cursor-pointer overflow-hidden group ${previewImage ? 'border-red-600/50' : 'border-neutral-700 hover:border-neutral-500 bg-neutral-900'}`}>
              {previewImage ? (
                <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center p-6">
                  <ImageIcon className="w-8 h-8 text-neutral-500 mx-auto mb-2" />
                  <span className="text-sm text-neutral-400">Chọn ảnh</span>
                </div>
              )}
              <input type="file" accept="image/*" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
            </div>
          </div>

          {/* CỘT PHẢI: FORM */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
            
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-medium text-neutral-300 mb-2">
                <Type className="w-4 h-4 text-red-500" /> Tên phim
              </label>
              <input type="text" name="title" required value={formData.title} onChange={handleChange} placeholder="Ví dụ: Đào, Phở và Piano" className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-3.5 focus:border-red-600 outline-none text-white" />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-neutral-300 mb-2">
                <LinkIcon className="w-4 h-4 text-blue-500" /> Link Video (M3U8)
              </label>
              <input type="text" name="m3u8_url" required value={formData.m3u8_url} onChange={handleChange} placeholder="https://..." className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-3.5 focus:border-blue-600 outline-none text-white font-mono text-sm" />
            </div>

            {/* --- HÀNG 3 CỘT: Thể loại, Thời lượng, Đánh giá --- */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-neutral-300 mb-2">
                  <Film className="w-4 h-4 text-yellow-500" /> Thể loại
                </label>
                <input type="text" name="genre" required value={formData.genre} onChange={handleChange} placeholder="VD: Phim Chiếu Rạp" className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-3.5 focus:border-yellow-500 outline-none text-white" />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-neutral-300 mb-2">
                  <Clock className="w-4 h-4 text-green-500" /> Thời lượng
                </label>
                <input type="text" name="duration" value={formData.duration} onChange={handleChange} placeholder="120 phút" className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-3.5 focus:border-green-500 outline-none text-white" />
              </div>

              {/* --- Ô NHẬP ĐÁNH GIÁ MỚI --- */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-neutral-300 mb-2">
                  <Star className="w-4 h-4 text-orange-400" /> Đánh giá (0-5)
                </label>
                <input 
                  type="number" step="0.1" min="0" max="10" name="rating" 
                  value={formData.rating} onChange={handleChange} 
                  placeholder="VD: 4.5" 
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-3.5 focus:border-orange-400 outline-none text-white" 
                />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-neutral-300 mb-2">
                <FileText className="w-4 h-4 text-purple-500" /> Mô tả
              </label>
              <textarea name="description" rows="3" value={formData.description} onChange={handleChange} placeholder="Tóm tắt..." className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-3.5 focus:border-purple-500 outline-none resize-none text-white"></textarea>
            </div>

            <div className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer ${formData.is_vip ? 'bg-red-900/20 border-red-600/50' : 'bg-neutral-900 border-neutral-700'}`} onClick={() => setFormData(prev => ({...prev, is_vip: !prev.is_vip}))}>
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${formData.is_vip ? 'bg-red-600 border-red-600' : 'border-neutral-500'}`}>
                  {formData.is_vip && <CheckCircle className="w-4 h-4 text-white" />}
                </div>
                <span className="text-sm font-bold text-white">Phim VIP</span>
              </div>
              {formData.is_vip && <span className="text-xs bg-red-600 text-white px-3 py-1 rounded-full font-bold">VIP</span>}
            </div>

            <button type="submit" disabled={loading} className={`w-full font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 mt-2 transition-all ${loading ? 'bg-neutral-700 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 text-white'}`}>
              {loading ? <Loader2 className="animate-spin" /> : <Upload className="w-5 h-5" />}
              {loading ? 'Đang xử lý...' : 'Xác Nhận Thêm Phim'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddMovie;