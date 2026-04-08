import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Video, Image as ImageIcon, Upload, Trash2, 
  Loader2, CheckCircle, AlertCircle, Film, XCircle 
} from 'lucide-react';
import NavBar from '../../components/navbar/NavBar.jsx';

// CẤU HÌNH API (Đúng với link bạn đã test)
const API_BASE = 'http://localhost:8080/trailer'; 

const AdminDashboard = () => {
  // --- STATE ---
  const [activeTab, setActiveTab] = useState('video'); // 'video' hoặc 'image'
  const [dataList, setDataList] = useState([]); 
  const [loading, setLoading] = useState(false); 
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState(null); // ID đang được xóa

  // State Form
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  // --- 1. GET DATA ---
  const fetchData = async () => {
    setLoading(true);
    try {
      const endpoint = activeTab === 'video' ? '/video-list' : '/image-list';
      const res = await axios.get(`${API_BASE}${endpoint}`);
      setDataList(res.data);
    } catch (error) {
      console.error("Lỗi tải dữ liệu:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // Reset form khi đổi tab
    setTitle('');
    setFile(null);
    setPreview(null);
  }, [activeTab]);

  // --- 2. HANDLE FILE ---
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  // --- 3. UPLOAD DATA ---
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Vui lòng chọn file!");

    setUploading(true);
    const formData = new FormData();
    formData.append('title', title);

    try {
      let endpoint = '';
      if (activeTab === 'video') {
        formData.append('video', file);
        endpoint = '/video-add';
      } else {
        formData.append('image', file);
        endpoint = '/image-add';
      }

      const res = await axios.post(`${API_BASE}${endpoint}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (res.data.success) {
        alert("Upload thành công!");
        setTitle('');
        setFile(null);
        setPreview(null);
        fetchData(); // Load lại list
      }
    } catch (error) {
      console.error("Lỗi upload:", error);
      alert("Upload thất bại!");
    } finally {
      setUploading(false);
    }
  };

  // --- 4. DELETE DATA (MỚI THÊM) ---
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa mục này?")) return;

    setDeletingId(id);
    try {
      const endpoint = activeTab === 'video' 
        ? `/video-delete/${id}` 
        : `/image-delete/${id}`;

      const res = await axios.delete(`${API_BASE}${endpoint}`);

      if (res.data.success) {
        // Xóa nhanh trên giao diện ko cần load lại trang
        setDataList(prev => prev.filter(item => item.id !== id));
      }
    } catch (error) {
      console.error("Lỗi xóa:", error);
      alert("Lỗi khi xóa!");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 mt-24 text-gray-200 font-sans p-6">
      <div className="max-w-7xl mx-auto">
        <NavBar />
        {/* HEADER */}
        <div className="flex items-center justify-between mb-8 border-b border-neutral-800 pb-4">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Film className="w-8 h-8 text-red-600" />
              RED ADMIN <span className="text-neutral-500 font-light text-xl">| Media Manager</span>
            </h1>
          </div>
          
          {/* TAB SWITCHER */}
          <div className="flex bg-neutral-900 p-1 rounded-lg border border-neutral-800">
            <button
              onClick={() => setActiveTab('video')}
              className={`flex items-center gap-2 px-5 py-2 rounded-md transition-all font-medium ${
                activeTab === 'video' 
                  ? 'bg-red-600 text-white shadow-red-900/20 shadow-lg' 
                  : 'text-gray-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <Video size={18} /> Video
            </button>
            <button
              onClick={() => setActiveTab('image')}
              className={`flex items-center gap-2 px-5 py-2 rounded-md transition-all font-medium ${
                activeTab === 'image' 
                  ? 'bg-red-600 text-white shadow-red-900/20 shadow-lg' 
                  : 'text-gray-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              <ImageIcon size={18} /> Banner
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* --- CỘT TRÁI: FORM UPLOAD (Chiếm 4 phần) --- */}
          <div className="lg:col-span-4">
            <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl sticky top-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Upload size={20} className="text-red-500" /> 
                Thêm Mới
              </h2>
              
              <form onSubmit={handleUpload} className="space-y-5">
                {/* Input Title */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tiêu đề</label>
                  <input 
                    type="text" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-white focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition"
                    placeholder="Nhập tiêu đề..."
                  />
                </div>

                {/* Input File */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">File Upload</label>
                  <div className="border-2 border-dashed border-neutral-700 hover:border-red-500 hover:bg-neutral-800/50 rounded-lg p-8 text-center transition cursor-pointer relative group">
                    <input 
                      type="file" 
                      accept={activeTab === 'video' ? "video/mp4" : "image/*"}
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="flex flex-col items-center group-hover:scale-105 transition">
                      <Upload className="text-gray-500 mb-2 group-hover:text-red-500" />
                      <span className="text-sm text-gray-400">
                        {file ? <span className="text-white font-semibold">{file.name}</span> : "Chọn file upload"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Preview Area */}
                {preview && (
                  <div className="rounded-lg overflow-hidden border border-neutral-700 bg-black">
                    {activeTab === 'video' ? (
                      <video src={preview} controls className="w-full h-40 object-cover opacity-80" />
                    ) : (
                      <img src={preview} alt="Preview" className="w-full h-40 object-cover opacity-80" />
                    )}
                  </div>
                )}

                {/* Submit Button */}
                <button 
                  type="submit" 
                  disabled={uploading}
                  className={`w-full py-3 rounded-lg font-bold text-white flex justify-center items-center gap-2 transition-all ${
                    uploading 
                      ? 'bg-neutral-700 cursor-not-allowed' 
                      : 'bg-red-600 hover:bg-red-700 shadow-lg shadow-red-900/30'
                  }`}
                >
                  {uploading ? <Loader2 className="animate-spin" /> : <CheckCircle size={20} />}
                  {uploading ? "Đang xử lý..." : "Xác nhận tải lên"}
                </button>
              </form>
            </div>
          </div>

          {/* --- CỘT PHẢI: LIST DATA (Chiếm 8 phần) --- */}
          <div className="lg:col-span-8">
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl min-h-[600px] p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">
                  Danh Sách {activeTab === 'video' ? 'Video' : 'Banner'}
                </h2>
                <span className="bg-neutral-800 px-3 py-1 rounded text-xs text-gray-400">
                  Total: {dataList.length}
                </span>
              </div>

              {loading ? (
                <div className="flex justify-center items-center h-64 text-red-500">
                  <Loader2 className="w-10 h-10 animate-spin" />
                </div>
              ) : dataList.length === 0 ? (
                <div className="text-center text-gray-600 py-20 flex flex-col items-center border-2 border-dashed border-neutral-800 rounded-lg">
                  <AlertCircle size={48} className="mb-2 opacity-50" />
                  <p>Danh sách trống</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {dataList.map((item) => (
                    <div key={item.id} className="group bg-black border border-neutral-800 rounded-lg overflow-hidden hover:border-red-900 transition-all relative">
                      
                      {/* Media Display */}
                      <div className="h-36 w-full bg-neutral-950 relative overflow-hidden">
                        {activeTab === 'video' ? (
                          <video 
                            src={item.video_url} 
                            className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition duration-500" 
                            muted loop 
                            onMouseOver={e => e.target.play()} 
                            onMouseOut={e => e.target.pause()}
                          />
                        ) : (
                          <img 
                            src={item.image_url} 
                            alt={item.title} 
                            className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition duration-500" 
                          />
                        )}
                        
                        {/* Overlay Controls */}
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2">
                           {/* Nút Xóa */}
                           <button 
                            onClick={() => handleDelete(item.id)}
                            disabled={deletingId === item.id}
                            className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transform hover:scale-110 transition shadow-lg"
                            title="Xóa mục này"
                           >
                              {deletingId === item.id ? <Loader2 size={20} className="animate-spin"/> : <Trash2 size={20} />}
                           </button>
                        </div>
                      </div>

                      {/* Info */}
                      <div className="p-3 border-t border-neutral-800">
                        <h3 className="font-semibold text-gray-200 text-sm truncate" title={item.title}>
                          {item.title || "No Title"}
                        </h3>
                        <p className="text-[10px] text-gray-500 mt-1 uppercase font-bold tracking-wider">
                          ID: {item.id} • {new Date(item.created_at).toLocaleDateString('vi-VN')}
                        </p>
                      </div>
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
};

export default AdminDashboard;