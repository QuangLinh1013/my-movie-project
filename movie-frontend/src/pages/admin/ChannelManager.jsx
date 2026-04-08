// src/components/admin/ChannelManager.jsx
"use client";
import React, { useState, useEffect } from 'react';
import { toast } from '../../components/ui/toast';
import Navbar from '../../components/navbar/Navbar.jsx';

export default function ChannelManager() {
  const [channels, setChannels] = useState([]);
  const [groups, setGroups] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // State cho Form
  const [formData, setFormData] = useState({
    name: '',
    stream_url: '',
    logo_url: '',
    group_id: '' 
  });

  // URL API Backend (Sửa lại port nếu bạn dùng khác 8080)
  const API_BASE = 'http://localhost:8080/tv';

  // 1. Load dữ liệu khi vào trang
  useEffect(() => {
    fetchGroups();
    fetchChannels();
  }, []);

  // Hàm lấy danh sách Nhóm (VTV, HTV...)
  const fetchGroups = async () => {
    try {
      const res = await fetch(`${API_BASE}/nav`);
      const data = await res.json();
      setGroups(data);
      // Mặc định chọn nhóm đầu tiên nếu có
      if (data.length > 0) {
        setFormData(prev => ({ ...prev, group_id: data[0].id }));
      }
    } catch (error) {
      console.error("Lỗi tải nhóm:", error);
    }
  };
  // Hàm lấy danh sách Kênh
  const fetchChannels = async () => {
    try {
      const res = await fetch(`${API_BASE}/channels`);
      const data = await res.json();
      setChannels(data);
    } catch (error) {
      console.error("Lỗi tải kênh:", error);
    }
  };

  // 2. Xử lý Thêm mới
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch(`${API_BASE}/channels`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
           ...formData,
           group_id: parseInt(formData.group_id) // Chắc chắn chuyển sang số
        })
      });

      if (res.ok) {
        toast("✅ Thêm kênh thành công!");
        setFormData({ name: '', stream_url: '', logo_url: '', group_id: groups[0]?.id || '' }); // Reset form
        fetchChannels(); // Load lại bảng
      } else {
        alert("❌ Lỗi khi thêm kênh!");
      }
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      alert("Lỗi kết nối server!");
    } finally {
      setIsLoading(false);
    }
  };

  // 3. Xử lý Xóa
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa kênh này?")) return;

    try {
      const res = await fetch(`${API_BASE}/channels/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchChannels(); // Load lại bảng
      } else {
        alert("Không thể xóa kênh này.");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 font-sans">
      <Navbar />
      <div className="max-w-6xl mt-20 mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-red-500 border-b border-gray-700 pb-4">
          QUẢN TRỊ KÊNH TRUYỀN HÌNH
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* CỘT TRÁI: FORM THÊM */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg sticky top-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-200">Thêm Kênh Mới</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Tên kênh */}
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Tên kênh</label>
                  <input
                    type="text"
                    required
                    placeholder="Ví dụ: VTV1 HD"
                    className="w-full bg-gray-700 border border-gray-600 rounded p-2 focus:border-red-500 outline-none transition"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                {/* Link Stream */}
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Link M3U8</label>
                  <input
                    type="url"
                    required
                    placeholder="http://..."
                    className="w-full bg-gray-700 border border-gray-600 rounded p-2 focus:border-red-500 outline-none transition"
                    value={formData.stream_url}
                    onChange={e => setFormData({ ...formData, stream_url: e.target.value })}
                  />
                </div>

                {/* Nhóm kênh (Dropdown) */}
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Nhóm kênh</label>
                  <select
                    className="w-full bg-gray-700 border border-gray-600 rounded p-2 focus:border-red-500 outline-none"
                    value={formData.group_id}
                    onChange={e => setFormData({ ...formData, group_id: e.target.value })}
                  >
                    {groups.map(group => (
                      <option key={group.id} value={group.id}>
                        {group.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Logo URL */}
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Logo URL (Tùy chọn)</label>
                  <input
                    type="text"
                    placeholder="Link ảnh logo..."
                    className="w-full bg-gray-700 border border-gray-600 rounded p-2 focus:border-red-500 outline-none transition"
                    value={formData.logo_url}
                    onChange={e => setFormData({ ...formData, logo_url: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-bold py-3 rounded transition shadow-lg disabled:opacity-50"
                >
                  {isLoading ? "Đang xử lý..." : "+ THÊM KÊNH"}
                </button>
              </form>
            </div>
          </div>

          {/* CỘT PHẢI: DANH SÁCH */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
              <div className="p-4 bg-gray-700 font-semibold flex justify-between items-center">
                <span>Danh sách hiện tại ({channels.length})</span>
                <button onClick={fetchChannels} className="text-sm text-blue-400 hover:underline">Làm mới</button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-gray-400 border-b border-gray-700 text-sm">
                      <th className="p-4">ID</th>
                      <th className="p-4">Tên kênh</th>
                      <th className="p-4">Nhóm</th>
                      <th className="p-4">Link</th>
                      <th className="p-4 text-right">Tác vụ</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {channels.map((ch) => (
                      <tr key={ch.id} className="border-b border-gray-700 hover:bg-gray-750 transition">
                        <td className="p-4 text-gray-500">#{ch.id}</td>
                        <td className="p-4 font-bold text-white flex items-center gap-2">
                          {ch.logo && <img src={ch.logo} alt="" className="w-6 h-6 object-contain" />}
                          {ch.name}
                        </td>
                        <td className="p-4 text-yellow-500">{ch.network || '---'}</td>
                        <td className="p-4 text-gray-400 max-w-[150px] truncate" title={ch.url}>
                          {ch.url}
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => handleDelete(ch.id)}
                            className="bg-red-900/50 text-red-400 hover:bg-red-600 hover:text-white px-3 py-1 rounded transition text-xs border border-red-900"
                          >
                            Xóa
                          </button>
                        </td>
                      </tr>
                    ))}
                    {channels.length === 0 && (
                      <tr>
                        <td colSpan="5" className="p-8 text-center text-gray-500">
                          Chưa có kênh nào. Hãy thêm kênh mới!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}