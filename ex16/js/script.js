'use strict';

(function () {
  const form = document.getElementById('form-viec');
  const inpViec = document.getElementById('nhap-viec');
  const ulDanhSach = document.getElementById('danh-sach');
  const elChanTrang = document.getElementById('chan-trang');

  let danhSach = [
    { id: 1, ten: 'Ôn tập bố cục CSS Grid và Flexbox', done: true },
    { id: 2, ten: 'Hoàn thành bài tập JavaScript DOM', done: false },
    { id: 3, ten: 'Kiểm tra giao diện responsive trên di động', done: false }
  ];

  let nextId = 4;

  function capNhatThongKe() {
    const chuaXong = danhSach.filter((item) => !item.done).length;
    elChanTrang.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
  }

  function render() {
    ulDanhSach.innerHTML = '';

    danhSach.forEach((item) => {
      const li = document.createElement('li');
      if (item.done) {
        li.className = 'done';
      }

      const vungChon = document.createElement('div');
      vungChon.className = 'muc-chon';
      vungChon.setAttribute('role', 'checkbox');
      vungChon.setAttribute('aria-checked', String(item.done));
      vungChon.tabIndex = 0;

      const oKiem = document.createElement('span');
      oKiem.className = 'o-kiem';

      const tenViec = document.createElement('span');
      tenViec.className = 'ten-viec';
      tenViec.textContent = item.ten;

      vungChon.appendChild(oKiem);
      vungChon.appendChild(tenViec);

      const nutXoa = document.createElement('button');
      nutXoa.type = 'button';
      nutXoa.className = 'nut-xoa';
      nutXoa.textContent = 'Xoá';

      vungChon.addEventListener('click', function () {
        item.done = !item.done;
        render();
      });

      vungChon.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          item.done = !item.done;
          render();
        }
      });

      nutXoa.addEventListener('click', function () {
        danhSach = danhSach.filter((x) => x.id !== item.id);
        render();
      });

      li.appendChild(vungChon);
      li.appendChild(nutXoa);
      ulDanhSach.appendChild(li);
    });

    capNhatThongKe();
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const ten = inpViec.value.trim();
    if (!ten) {
      inpViec.focus();
      return;
    }

    danhSach.push({ id: nextId++, ten, done: false });
    inpViec.value = '';
    inpViec.focus();
    render();
  });

  render();
})();
