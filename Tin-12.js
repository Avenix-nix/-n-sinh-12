(() => {
  const SUBJ = 'Sinh học 12';
  const Q = window.Q || (window.Q = []);
  const push = item => Q.push({ ...item, sub: SUBJ });

  // m, t, n nhận thêm tham số img tùy chọn ở cuối và tự gắn môn SUBJ của file này
  const m = (s, q, o, a, e, img = '') => push({ t: 'm', s, q, o, a, e, img });
  const t = (s, q, st, e, img = '') => push({ t: 't', s, q, st, e, img });
  const n = (s, q, a, e, img = '') => push({ t: 'n', s, q, a: String(a), e, img });

// --- DỮ LIỆU BÀI ---
  
  })();
