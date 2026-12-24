'use strict';

(function () {
  const nut = document.getElementById('cong-gat');
  const trangThai = document.getElementById('trang-thai');

  nut.addEventListener('click', function () {
    const laToi = document.body.classList.toggle('toi');
    nut.setAttribute('aria-pressed', String(laToi));
    trangThai.innerHTML = laToi
      ? 'Chế độ hiện tại: <strong>Tối (Dark Mode)</strong>'
      : 'Chế độ hiện tại: <strong>Sáng (Light Mode)</strong>';
  });
})();
