import React from "react";

export default function DateSelector({ onChange }) {
  return (
    <select
      className="bg-[#222] text-white px-3 py-2 rounded border border-gray-600"
      onChange={(e) => onChange(e.target.value)}
    >
      <option>Hôm nay</option>
      <option>Ngày mai</option>
      <option>Tuần này</option>
    </select>
  );
}
