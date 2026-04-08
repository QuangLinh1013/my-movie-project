import React from "react";

/**
 * Component hiển thị danh sách tập phim.
 *
 * @param {object[]} episodes - Mảng các tập phim. (vd: [{ id: 1, title: "Tập 1", duration: "10:30" }])
 * @param {object} currentEpisode - Tập phim đang phát hiện tại.
 * @param {function} onSelectEpisode - Hàm callback được gọi khi một tập được chọn.
 */
export default function EpisodeList({
  episodes,
  currentEpisode,
  onSelectEpisode,
}) {
  return (
    <div className="flex flex-col gap-2 max-h-[60vh] overflow-auto 
                   scrollbar-thin scrollbar-thumb-neutral-600 scrollbar-track-transparent">
      {episodes.map((ep) => {
        // Kiểm tra xem tập này có phải là tập đang phát không
        const isActive = currentEpisode?.id === ep.id;

        return (
          <button
            key={ep.id}
            onClick={() => onSelectEpisode(ep)}
            disabled={isActive} // Vô hiệu hóa nút nếu đang phát tập đó
            className={`
              w-full text-left px-3 py-2.5 rounded 
              transition-all duration-200 ease-in-out
              ${
                isActive
                  ? "bg-blue-600 text-white cursor-default" // Style cho tập đang hoạt động
                  : "bg-neutral-800/60 hover:bg-neutral-700 cursor-pointer" // Style mặc định
              }
            `}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">{ep.title}</span>

              {/* Hiển thị "Đang phát" hoặc thời lượng (nếu có) */}
              <span className="text-sm">
                {isActive ? (
                  <span className="font-semibold">Đang phát...</span>
                ) : (
                  ep.duration || "" // Hiển thị thời lượng nếu có, vd: "10:30"
                )}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}