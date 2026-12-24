'use strict';

(function () {
  const form = document.getElementById('form-dang-ky');
  const inpHoTen = document.getElementById('ho-ten');
  const inpEmail = document.getElementById('email');
  const inpMatKhau = document.getElementById('mat-khau');
  const inpXacNhan = document.getElementById('xac-nhan');

  const tbHoTen = document.getElementById('tb-ho-ten');
  const tbEmail = document.getElementById('tb-email');
  const tbMatKhau = document.getElementById('tb-mat-khau');
  const tbXacNhan = document.getElementById('tb-xac-nhan');
  const elKetQua = document.getElementById('ket-qua-chung');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function datTrangThai(inputEl, tbEl, hopLe, thongBao) {
    inputEl.classList.remove('loi', 'ok');
    tbEl.classList.remove('loi', 'ok');

    if (hopLe) {
      inputEl.classList.add('ok');
      tbEl.classList.add('ok');
      tbEl.textContent = '✓ Hợp lệ';
    } else {
      inputEl.classList.add('loi');
      tbEl.classList.add('loi');
      tbEl.textContent = `✗ ${thongBao}`;
    }
    return hopLe;
  }

  function kiemTraHoTen() {
    const val = inpHoTen.value.trim();
    if (!val) {
      return datTrangThai(inpHoTen, tbHoTen, false, 'Vui lòng nhập họ và tên.');
    }
    if (val.length < 2) {
      return datTrangThai(inpHoTen, tbHoTen, false, 'Họ và tên phải có ít nhất 2 ký tự.');
    }
    return datTrangThai(inpHoTen, tbHoTen, true);
  }

  function kiemTraEmail() {
    const val = inpEmail.value.trim();
    if (!val) {
      return datTrangThai(inpEmail, tbEmail, false, 'Vui lòng nhập địa chỉ email.');
    }
    if (!emailRegex.test(val)) {
      return datTrangThai(inpEmail, tbEmail, false, 'Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn).');
    }
    return datTrangThai(inpEmail, tbEmail, true);
  }

  function kiemTraMatKhau() {
    const val = inpMatKhau.value;
    if (!val) {
      return datTrangThai(inpMatKhau, tbMatKhau, false, 'Vui lòng nhập mật khẩu.');
    }
    if (val.length < 6) {
      return datTrangThai(inpMatKhau, tbMatKhau, false, 'Mật khẩu phải có tối thiểu 6 ký tự.');
    }
    return datTrangThai(inpMatKhau, tbMatKhau, true);
  }

  function kiemTraXacNhan() {
    const val = inpXacNhan.value;
    if (!val) {
      return datTrangThai(inpXacNhan, tbXacNhan, false, 'Vui lòng nhập lại mật khẩu.');
    }
    if (val !== inpMatKhau.value) {
      return datTrangThai(inpXacNhan, tbXacNhan, false, 'Mật khẩu xác nhận không khớp.');
    }
    return datTrangThai(inpXacNhan, tbXacNhan, true);
  }

  inpHoTen.addEventListener('input', kiemTraHoTen);
  inpEmail.addEventListener('input', kiemTraEmail);
  inpMatKhau.addEventListener('input', function () {
    kiemTraMatKhau();
    if (inpXacNhan.value) {
      kiemTraXacNhan();
    }
  });
  inpXacNhan.addEventListener('input', kiemTraXacNhan);

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const ok1 = kiemTraHoTen();
    const ok2 = kiemTraEmail();
    const ok3 = kiemTraMatKhau();
    const ok4 = kiemTraXacNhan();

    if (ok1 && ok2 && ok3 && ok4) {
      elKetQua.className = 'ket-qua-chung thanh-cong';
      elKetQua.textContent = `Đăng ký thành công cho ${inpHoTen.value.trim()} (${inpEmail.value.trim()})!`;
    } else {
      elKetQua.className = 'ket-qua-chung';
      elKetQua.textContent = '';
    }
  });
})();
