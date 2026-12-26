'use strict';

(function () {
  const anh = document.getElementById('anh-hieu-ung');
  const thanhNut = document.getElementById('thanh-nut');

  thanhNut.querySelectorAll('.nut').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.classList.contains('active')));
  });

  thanhNut.addEventListener('click', function (event) {
    const nut = event.target.closest('button[data-eff]');
    if (!nut) return;

    thanhNut.querySelectorAll('.nut').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    nut.classList.add('active');
    nut.setAttribute('aria-pressed', 'true');

    anh.className = `eff-${nut.dataset.eff}`;
  });
})();
