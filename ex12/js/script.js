'use strict';

(function () {
  const elNam = document.getElementById('lich-nam');
  const elThang = document.getElementById('lich-thang');
  const elNgay = document.getElementById('lich-ngay');
  const elThu = document.getElementById('lich-thu');
  const elChao = document.getElementById('loi-chao');
  const elLoi = document.getElementById('thong-bao-loi');

  const form = document.getElementById('form-lich');
  const inpNgay = document.getElementById('nhap-ngay');
  const inpThang = document.getElementById('nhap-thang');
  const inpNam = document.getElementById('nhap-nam');

  const formatThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

  function chuanHoaThu(chuoiThu) {
    return chuoiThu
      .split(' ')
      .map((tu) => tu.charAt(0).toUpperCase() + tu.slice(1))
      .join(' ');
  }

  function capNhatLoiChao() {
    const gio = new Date().getHours();
    if (gio < 12) {
      elChao.textContent = 'Chào buổi sáng!';
    } else if (gio <= 17) {
      elChao.textContent = 'Chào buổi chiều!';
    } else {
      elChao.textContent = 'Chào buổi tối!';
    }
  }

  function hienThiLich(ngay, thang, nam) {
    const d = new Date(nam, thang - 1, ngay);
    if (
      Number.isNaN(d.getTime()) ||
      d.getFullYear() !== nam ||
      d.getMonth() !== thang - 1 ||
      d.getDate() !== ngay
    ) {
      elLoi.textContent = 'Ngày tháng năm không hợp lệ. Vui lòng kiểm tra lại.';
      return false;
    }

    elLoi.textContent = '';
    elNam.textContent = String(d.getFullYear());
    elThang.textContent = `Tháng ${d.getMonth() + 1}`;
    elNgay.textContent = String(d.getDate());
    elThu.textContent = chuanHoaThu(formatThu.format(d));
    return true;
  }

  function khoiTao() {
    const homNay = new Date();
    const ngay = homNay.getDate();
    const thang = homNay.getMonth() + 1;
    const nam = homNay.getFullYear();

    inpNgay.value = ngay;
    inpThang.value = thang;
    inpNam.value = nam;

    hienThiLich(ngay, thang, nam);
    capNhatLoiChao();
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const ngay = parseInt(inpNgay.value, 10);
    const thang = parseInt(inpThang.value, 10);
    const nam = parseInt(inpNam.value, 10);

    if (!ngay || !thang || !nam) {
      elLoi.textContent = 'Vui lòng nhập đầy đủ ngày, tháng, năm.';
      return;
    }

    hienThiLich(ngay, thang, nam);
  });

  khoiTao();
})();
