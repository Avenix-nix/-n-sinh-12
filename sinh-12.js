(() => {
  const SUBJ = 'Sinh học 12';
  const Q = window.Q || (window.Q = []);
  const push = item => Q.push({ ...item, sub: SUBJ });

  // m, t, n nhận thêm tham số img tùy chọn ở cuối và tự gắn môn SUBJ của file này
  const m = (s, q, o, a, e, img = '') => push({ t: 'm', s, q, o, a, e, img });
  const t = (s, q, st, e, img = '') => push({ t: 't', s, q, st, e, img });
  const n = (s, q, a, e, img = '') => push({ t: 'n', s, q, a: String(a), e, img });

  // --- DỮ LIỆU BÀI 8: QUY LUẬT PHÂN LI ---
  const B1 = 'Bài 8 · Quy luật phân li';
  m(B1,'Nhà khoa học nào được công nhận là “cha đẻ của di truyền học hiện đại”?',['G. J. Mendel','J. Monod','F. Jacob','Correns'],0,'Mendel là cha đẻ của di truyền học hiện đại.');
  m(B1,'Cơ thể có kiểu gene Aa giảm phân cho bao nhiêu loại giao tử?',['2','1','3','4'],0,'Kiểu gene Aa cho 2 loại giao tử là A và a.');
  // ... Dán toàn bộ các câu hỏi còn lại của Sinh học 12 vào đây ...

  // --- DỮ LIỆU BÀI 8 (PHÂN LI ĐỘC LẬP) & BÀI 9 (MỞ RỘNG QUY LUẬT MENDEL) ---
  const B2='Bài 8 · Phân li độc lập',B3='Bài 9 · Đồng trội, trội không hoàn toàn, nhóm máu',B4='Bài 9 · Tương tác gene';
  // ...

  // --- BÀI 10: DI TRUYỀN GIỚI TÍNH VÀ DI TRUYỀN LIÊN KẾT GIỚI TÍNH ---
  const B5='Bài 10 · Di truyền giới tính và liên kết giới tính',B6='Bài 11 · Liên kết gene',B7='Bài 11 · Hoán vị gene';
  // ...
})();

