import React, { useState, useRef } from 'react';
import { Input } from "@/components/ui/input"; // Đường dẫn component của bạn
import { SearchIcon, Loader2, X } from "lucide-react";
import { cn } from "@/lib/utils"; // Hàm nối class của shadcn/ui (hoặc dùng template literal)

export default function ExpandableSearch({ 
  id, 
  searchPlaceholder, 
  searchValue, 
  setSearchValue, 
  handleKeyDown, 
  loading,
  suggestions,
  setShowSuggestions 
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const inputRef = useRef(null);

  // Xử lý khi click vào icon tìm kiếm để mở
  const handleToggle = () => {
    setIsExpanded(true);
    setTimeout(() => inputRef.current?.focus(), 100); // Focus sau khi animation bắt đầu
  };

  // Xử lý khi click nút X
  const handleClear = (e) => {
    e.stopPropagation();
    setSearchValue("");
    if (!searchValue) {
        setIsExpanded(false); // Thu nhỏ lại nếu không có text
    }
    inputRef.current?.focus();
  };

  // Xử lý khi click ra ngoài hoặc Blur (Tuỳ chọn: nếu muốn tự đóng khi mất focus)
  const handleBlur = () => {
    if (!searchValue) {
      setIsExpanded(false);
    }
  };

  return (
    <div className="flex w-full justify-end">
      {/* Container chính: Kiểm soát độ rộng 
         - Khi đóng: w-10 (chỉ hiện icon)
         - Khi mở: w-full (hiện hết)
         - transition-all: Tạo hiệu ứng mượt
      */}
      <div 
        className={cn(
          "relative flex items-center transition-all duration-500 ease-in-out",
          isExpanded || searchValue ? "w-full" : "w-10"
        )}
      >
        <Input
          ref={inputRef}
          id={`input-${id}`}
          className={cn(
            "h-10 pe-10 text-sm md:text-base rounded-full border-none shadow-none", // border-none để trông liền mạch
            "bg-muted/50 focus:bg-background transition-colors duration-300", // Hiệu ứng đổi màu nền
            "focus-visible:ring-2 focus-visible:ring-red-500",
            // Padding trái thay đổi để tránh đè icon khi đóng
            isExpanded || searchValue ? "ps-10 w-full opacity-100" : "ps-0 w-0 opacity-0 px-0 pointer-events-none"
          )}
          placeholder={isExpanded ? (searchPlaceholder || "Tìm kiếm phim...") : ""}
          type="search"
          autoComplete="off"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            setIsExpanded(true);
            if (suggestions.length > 0) setShowSuggestions(true);
          }}
          onBlur={handleBlur}
        />

        {/* Search Icon / Loader: Luôn nằm bên trái của Input */}
        <div 
            onClick={handleToggle}
            className="absolute inset-y-0 start-0 flex cursor-pointer items-center justify-center ps-3 text-muted-foreground hover:text-red-500 transition-colors z-10"
        >
            {loading ? (
                <Loader2 className="animate-spin text-red-500" size={20} /> 
            ) : (
                <SearchIcon size={20} />
            )}
        </div>

        {/* Clear Button: Chỉ hiện khi có text hoặc đang mở rộng */}
        <div 
            onClick={handleClear}
            className={cn(
                "absolute inset-y-0 end-0 flex items-center justify-center pe-3 cursor-pointer text-muted-foreground hover:text-foreground transition-opacity duration-300",
                searchValue ? "opacity-100" : "opacity-0 pointer-events-none"
            )}
        >
            <X size={16} />
        </div>
      </div>
    </div>
  );
}