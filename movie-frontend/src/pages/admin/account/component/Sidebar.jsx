import React from 'react';
import { User, Crown, Settings, LogOut, ChevronRight } from 'lucide-react';

const Sidebar = ({ userData, activeTab, setActiveTab, handleLogout, }) => {
  const menuItems = [
    { id: 'profile', label: 'Thông tin cá nhân', icon: User },
    { id: 'subscription', label: 'Gói dịch vụ', icon: Crown },
    
  ];

  return (
    <div className="md:col-span-3 space-y-6">
      {/* User Short Card */}
      <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
        <div className="relative">
          <img src={userData.avatar} alt="Avatar" className="w-14 h-14 rounded-full object-cover" />
          {userData.isVip && (
            <div className="">
             {/* vip */}
            </div>
          )} 
        </div>
        <div className="overflow-hidden">
          <h3 className="font-bold text-lg truncate">{userData.name}</h3>
          
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-200 group ${
              activeTab === item.id 
                ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-900/20' 
                : 'hover:bg-white/5 text-gray-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'text-gray-500 group-hover:text-white'} />
              <span className="font-medium">{item.label}</span>
            </div>
            {activeTab === item.id && <ChevronRight size={16} />}
          </button>
        ))}
        
        <div className="h-[1px] bg-white/10 my-2 mx-4"></div>
        
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 p-4 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">Đăng xuất</span>
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;