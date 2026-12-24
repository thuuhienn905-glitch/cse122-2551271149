'use strict';

(function () {
  const elDongHo = document.getElementById('dong-ho');
  const elLoiChao = document.getElementById('loi-chao');

  function anhSo(so, nhan) {
    const chuc = Math.floor(so / 10);
    const donVi = so % 10;
    return (
      `<img src="images/0${chuc}.gif" alt="${chuc}" width="34" height="52">` +
      `<img src="images/0${donVi}.gif" alt="${donVi}" width="34" height="52">`
    );
  }

  function layLoiChao(gio) {
    if (gio < 12) {
      return 'Chào buổi sáng!';
    }
    if (gio <= 17) {
      return 'Chào buổi chiều!';
    }
    return 'Chào buổi tối!';
  }

  function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    const haiCham = '<img src="images/haicham.gif" alt=":" width="16" height="52">';

    elDongHo.innerHTML =
      anhSo(gio, 'giờ') +
      haiCham +
      anhSo(phut, 'phút') +
      haiCham +
      anhSo(giay, 'giây');

    elLoiChao.textContent = layLoiChao(gio);
  }

  capNhat();
  setInterval(capNhat, 1000);
})();
