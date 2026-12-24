'use strict';

(function () {
  const anh = document.getElementById('anh-hieu-ung');
  const thanhNut = document.getElementById('thanh-nut');

  thanhNut.addEventListener('click', function (event) {
    const nut = event.target.closest('button[data-eff]');
    if (!nut) return;

    thanhNut.querySelectorAll('.nut').forEach((b) => b.classList.remove('active'));
    nut.classList.add('active');

    anh.className = `eff-${nut.dataset.eff}`;
  });
})();
