import React from 'react';

const InputField = ({ label, value, icon: Icon, disabled = false }) => (
  <div className="space-y-2">
    <label className="text-sm font-medium text-gray-400 ml-1">{label}</label>
    <div className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-colors ${
      disabled 
        ? 'bg-[#252525] border-transparent text-gray-500 cursor-not-allowed' 
        : 'bg-[#252525] border-transparent text-white focus-within:border-red-500/50 focus-within:bg-[#2a2a2a]'
    }`}>
      {Icon && <Icon size={18} className={disabled ? 'text-gray-600' : 'text-gray-400'} />}
      <input 
        type="text" 
        defaultValue={value} 
        disabled={disabled}
        className="bg-transparent border-none outline-none w-full text-sm font-medium placeholder-gray-600"
      />
    </div>
  </div>
);

export default InputField;