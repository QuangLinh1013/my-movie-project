// File: src/utils/toast.js

export function toast(message, { type = 'success', duration = 3000 } = {}) {
  try {
    // 1. Kiểm tra hoặc tạo container
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      // Xếp chồng góc trên bên phải, z-index cao nhất
      container.className = 'fixed top-5 right-5 z-[99999] flex flex-col gap-3 pointer-events-none';
      document.body.appendChild(container);
    }

    // 2. Cấu hình Style cho Dark Mode
    const styles = {
      success: {
        border: 'border-l-4 border-green-500',
        bg: 'bg-[#141414]', // Nền đen
        text: 'text-green-400',
        icon: `<svg class="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`
      },
      error: {
        border: 'border-l-4 border-red-600',
        bg: 'bg-[#141414]',
        text: 'text-red-400',
        icon: `<svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`
      },
      info: {
        border: 'border-l-4 border-blue-500',
        bg: 'bg-[#141414]',
        text: 'text-blue-400',
        icon: `<svg class="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`
      }
    };

    const style = styles[type] || styles.success;

    // 3. Tạo Element
    const toastEl = document.createElement('div');
    
    // Class Tailwind: Nền đen, shadow, border nhẹ, text trắng
    toastEl.className = `
      ${style.border} 
      pointer-events-auto 
      ${style.bg} 
      border border-zinc-800
      text-white
      px-4 py-3 rounded shadow-[0_0_15px_rgba(0,0,0,0.5)] 
      flex items-center gap-3 
      min-w-[300px] max-w-sm 
      transform transition-all duration-300 ease-out 
      translate-x-[120%] opacity-0
    `;

    toastEl.innerHTML = `
      <div class="flex-shrink-0">${style.icon}</div>
      <div class="flex-1 text-sm font-medium">${message}</div>
      <button onclick="this.parentElement.remove()" class="text-zinc-500 hover:text-white transition-colors">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>
    `;

    // 4. Đưa vào DOM
    container.appendChild(toastEl);

    // 5. Animation vào
    requestAnimationFrame(() => {
      toastEl.classList.remove('translate-x-[120%]', 'opacity-0');
      toastEl.classList.add('translate-x-0', 'opacity-100');
    });

    // 6. Tự động ẩn
    setTimeout(() => {
      if (toastEl && toastEl.parentElement) {
        toastEl.classList.add('translate-x-[120%]', 'opacity-0');
        setTimeout(() => {
          if (toastEl.parentElement) toastEl.remove();
          if (container.childNodes.length === 0) container.remove();
        }, 300);
      }
    }, duration);

  } catch (e) {
    console.error(e);
  }
}

export default toast;