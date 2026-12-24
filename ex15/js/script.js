'use strict';

(function () {
  const elPhepTinh = document.getElementById('phep-tinh');
  const elKetQua = document.getElementById('ket-qua');
  const luoiPhim = document.getElementById('luoi-phim');

  let bieuThuc = '';
  let daTinh = false;

  function tokenHoa(str) {
    const chuan = str
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-');
    const tokens = [];
    let i = 0;

    while (i < chuan.length) {
      const ch = chuan[i];
      if (ch === ' ') {
        i += 1;
        continue;
      }

      if (
        (ch >= '0' && ch <= '9') ||
        ch === '.' ||
        (ch === '-' && (tokens.length === 0 || ['(', '+', '-', '*', '/', '%'].includes(tokens[tokens.length - 1])))
      ) {
        let num = ch;
        i += 1;
        while (i < chuan.length && ((chuan[i] >= '0' && chuan[i] <= '9') || chuan[i] === '.')) {
          num += chuan[i];
          i += 1;
        }
        const val = Number(num);
        if (Number.isNaN(val)) {
          throw new Error('Biểu thức không hợp lệ');
        }
        tokens.push(val);
        continue;
      }

      if ('+-*/%()'.includes(ch)) {
        tokens.push(ch);
        i += 1;
        continue;
      }

      throw new Error('Ký tự không hợp lệ');
    }
    return tokens;
  }

  function tinhBieuThuc(str) {
    const tokens = tokenHoa(str);
    let pos = 0;

    function peek() {
      return tokens[pos];
    }

    function consume() {
      const t = tokens[pos];
      pos += 1;
      return t;
    }

    function parseExpr() {
      let left = parseTerm();
      while (peek() === '+' || peek() === '-') {
        const op = consume();
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      let left = parseFactor();
      while (peek() === '*' || peek() === '/' || peek() === '%') {
        const op = consume();
        const right = parseFactor();
        if (op === '*') {
          left *= right;
        } else if (op === '/') {
          if (right === 0) throw new Error('Chia cho 0');
          left /= right;
        } else {
          if (right === 0) throw new Error('Chia cho 0');
          left %= right;
        }
      }
      return left;
    }

    function parseFactor() {
      const tok = peek();
      if (tok === '(') {
        consume();
        const val = parseExpr();
        if (consume() !== ')') {
          throw new Error('Thiếu dấu ngoặc đóng');
        }
        return val;
      }
      if (typeof tok === 'number') {
        consume();
        return tok;
      }
      throw new Error('Cú pháp không hợp lệ');
    }

    const res = parseExpr();
    if (pos !== tokens.length) {
      throw new Error('Biểu thức dư ký tự');
    }
    return Math.round(res * 1e10) / 1e10;
  }

  function capNhatHienThi(ketQuaText) {
    elPhepTinh.textContent = bieuThuc || '0';
    if (ketQuaText !== undefined) {
      elKetQua.textContent = ketQuaText;
    }
  }

  function themKyTu(val) {
    if (daTinh && /^[0-9.]$/.test(val)) {
      bieuThuc = '';
    }
    daTinh = false;
    bieuThuc += val;
    capNhatHienThi();
  }

  function xuLyNgoac() {
    const mo = (bieuThuc.match(/\(/g) || []).length;
    const dong = (bieuThuc.match(/\)/g) || []).length;
    const cuoi = bieuThuc.slice(-1);

    if (mo > dong && /[0-9)]/.test(cuoi)) {
      themKyTu(')');
    } else {
      themKyTu('(');
    }
  }

  function thucHienTinh() {
    if (!bieuThuc) return;
    try {
      const kq = tinhBieuThuc(bieuThuc);
      capNhatHienThi(String(kq));
      bieuThuc = String(kq);
      daTinh = true;
    } catch (_err) {
      elKetQua.textContent = 'Lỗi';
      daTinh = true;
    }
  }

  function xoaTatCa() {
    bieuThuc = '';
    daTinh = false;
    capNhatHienThi('0');
  }

  luoiPhim.addEventListener('click', function (event) {
    const btn = event.target.closest('button');
    if (!btn) return;

    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === 'clear') {
      xoaTatCa();
    } else if (action === 'equal') {
      thucHienTinh();
    } else if (action === 'paren') {
      xuLyNgoac();
    } else if (value) {
      themKyTu(value);
    }
  });

  document.addEventListener('keydown', function (event) {
    const k = event.key;
    if (/^[0-9.%()]$/.test(k)) {
      themKyTu(k);
    } else if (k === '+') {
      themKyTu('+');
    } else if (k === '-') {
      themKyTu('−');
    } else if (k === '*') {
      themKyTu('×');
    } else if (k === '/') {
      event.preventDefault();
      themKyTu('÷');
    } else if (k === 'Enter' || k === '=') {
      event.preventDefault();
      thucHienTinh();
    } else if (k === 'Escape' || k === 'c' || k === 'C') {
      xoaTatCa();
    } else if (k === 'Backspace') {
      bieuThuc = bieuThuc.slice(0, -1);
      capNhatHienThi();
    }
  });
})();
