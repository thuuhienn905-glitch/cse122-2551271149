'use strict';

(function () {
  const nut = document.getElementById('cong-gat');
  const trangThai = document.getElementById('trang-thai');
  const STORAGE_KEY = 'cse122-ex22-theme';

  function apDungCheDo(laToi) {
    document.body.classList.toggle('toi', laToi);
    nut.setAttribute('aria-pressed', String(laToi));
    trangThai.innerHTML = laToi
      ? 'Chế độ hiện tại: <strong>Tối (Dark Mode)</strong>'
      : 'Chế độ hiện tại: <strong>Sáng (Light Mode)</strong>';
  }

  try {
    if (localStorage.getItem(STORAGE_KEY) === 'toi') {
      apDungCheDo(true);
    }
  } catch (_err) {
    // Ignore storage access errors in restricted contexts
  }

  nut.addEventListener('click', function () {
    const laToi = !document.body.classList.contains('toi');
    apDungCheDo(laToi);
    try {
      localStorage.setItem(STORAGE_KEY, laToi ? 'toi' : 'sang');
    } catch (_err) {
      // Ignore storage access errors in restricted contexts
    }
  });
})();
