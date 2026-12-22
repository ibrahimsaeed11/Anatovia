/* calc.js — ROM & MMT recording calculator: enter a patient's measurements, see % of normal, export a PDF.
   Built fully on the device (canvas → JPEG → PDF). Normal values are textbook references (clinic-data.js) — practice tool, not a clinical record. */
'use strict';
if (!window.__calcLoaded) (() => {
  window.__calcLoaded = 1;
  const { S, $, esc } = A;
  const ar = () => S.lang === 'ar';
  const T = (en, a) => (ar() ? a : en);
  const J = () => window.JOINTS || [];
  const GRADES = ['0', '1', '2', '3', '3+', '4-', '4', '4+', '5'];
  const W = 1240, H = 1754, M = 70, CW = W - 2 * M;

  /* ───────── state (persisted) ───────── */
  const blank = () => ({ pt: { name: '', age: '', side: 'R', note: '' }, j: 'shoulder', data: {} });
  const st = () => { const d = Store.d; if (!d.calc) d.calc = blank(); return d.calc; };
  const jd = (id) => { const c = st(); if (!c.data[id]) c.data[id] = { rom: {}, mmt: {} }; return c.data[id]; };
  const normMax = (s) => { const m = /[–-]\s*(\d+(?:\.\d+)?)\s*(?:°|mm|cm)/.exec(s) || /^(?:≥\s*)?(\d+(?:\.\d+)?)\s*(?:°|mm|cm)/.exec(s); return m ? +m[1] : 0; };
  const num = (v) => { const n = parseFloat(v); return isNaN(n) ? null : n; };
  function status(norm, a, p) {
    const nm = normMax(norm);
    if (a == null) return { pct: null, k: '', txt: '—' };
    if (!nm) return { pct: null, k: '', txt: '—' };
    const pc = Math.round((100 * a) / nm);
    let k = pc >= 90 ? 'good' : pc >= 50 ? 'warn' : 'bad';
    let txt = pc >= 90 ? T('Normal', 'طبيعي') : pc >= 50 ? T('Limited', 'محدود') : T('Markedly limited', 'محدود جدًا');
    if (p != null && p - a >= 10) txt += ' · ' + T('A<P', 'نشط<سلبي');
    return { pct: pc, k, txt };
  }
  const normTxt = (s) => s.replace(/\s*\(.*\)/, '');

  /* ───────── UI ───────── */
  function open() {
    const c = st();
    A.modal(() => {
      const j = J().find((x) => x.id === c.j) || J()[0], d = jd(j.id);
      const sel = (v, o) => o.map(([k, l]) => `<option value="${k}" ${v === k ? 'selected' : ''}>${esc(l)}</option>`).join('');
      let h = `<h2>🧮 ${T('ROM & MMT calculator', 'حاسبة ROM و MMT')}</h2><p class="lead">${T('Record a patient\'s measurements, see % of normal, export a PDF.', 'سجّل قياسات المريض، شوف النسبة من الطبيعي، واطلع ملف PDF.')}</p>` +
        `<div class="calc-pt"><input data-calc="name" placeholder="${T('Patient name / code', 'اسم المريض أو كود')}" value="${esc(c.pt.name)}"><input data-calc="age" inputmode="numeric" placeholder="${T('Age', 'السن')}" value="${esc(c.pt.age)}" style="max-width:76px">` +
        `<select data-calc="side">${sel(c.pt.side, [['R', T('Right', 'يمين')], ['L', T('Left', 'شمال')], ['B', T('Both', 'الاتنين')]])}</select></div>` +
        `<button type="button" class="btn wide" style="margin-bottom:8px" data-act="om">📏 ${T('Outcome measures (Oswestry, DASH, Berg, TUG…)', 'مقاييس التقييم (Oswestry وDASH وBerg وTUG…)')}</button>` + `<div class="row calc-tabs">` + J().map((x) => { const has = Object.keys(jd(x.id).rom).length + Object.keys(jd(x.id).mmt).length; return `<button class="opt ${x.id === j.id ? 'sel' : ''}" data-act="calcj" data-id="${x.id}">${esc(T(x.en, x.ar))}${has ? ' •' : ''}</button>`; }).join('') + '</div>' +
        `<h4>${T('Range of motion (degrees; mm / cm where stated)', 'مدى الحركة (بالدرجات؛ أو مم / سم حسب ما هو مكتوب)')}</h4><div class="calc-t"><div class="calc-r calc-h"><span>${T('Movement', 'الحركة')}</span><span>${T('Active', 'نشط')}</span><span>${T('Passive', 'سلبي')}</span><span>%</span></div>`;
      j.rom.forEach((r, i) => {
        const v = d.rom[i] || {}, s = status(r[2], num(v.a), num(v.p));
        h += `<div class="calc-r"><span><b>${esc(T(r[0], r[1]))}</b><small>${T('Normal', 'الطبيعي')}: ${esc(normTxt(r[2]))}</small></span>` +
          `<input data-calc="a" data-j="${j.id}" data-i="${i}" inputmode="decimal" value="${esc(v.a || '')}"><input data-calc="p" data-j="${j.id}" data-i="${i}" inputmode="decimal" value="${esc(v.p || '')}">` +
          `<span class="calc-pc ${s.k}" id="cp_${i}">${s.pct == null ? '—' : s.pct + '%'}</span></div>`;
      });
      h += `</div><h4>${T('Muscle strength (MMT 0–5)', 'القوة العضلية (MMT 0–5)')}</h4><div class="calc-t">`;
      j.mmt.forEach((m, i) => {
        const g = d.mmt[i] || '';
        h += `<div class="calc-r calc-m"><span><b>${esc(T(m[0], m[1]))}</b><small>${esc(T(m[2], m[3]))}</small></span><select data-calc="m" data-j="${j.id}" data-i="${i}"><option value="">—</option>${GRADES.map((x) => `<option ${g === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>`;
      });
      h += `</div><textarea data-calc="note" rows="2" placeholder="${T('Notes (pain, observations…)', 'ملاحظات (ألم، ملاحظات…)')}" style="width:100%;margin-top:10px">${esc(c.pt.note)}</textarea>` +
        `<button type="button" class="btn primary wide" style="margin-top:10px" data-act="calcpdf">📄 ${T('Create PDF', 'اطلع PDF')}</button>` +
        `<button type="button" class="btn wide" style="margin-top:8px" data-act="calcclear">🗑️ ${T('New patient (clear)', 'مريض جديد (مسح)')}</button>` +
        `<p class="tiny">${T('Normal values vary between sources and people — practice tool, confirm with your supervisor.', 'القيم الطبيعية بتختلف بين المراجع والأشخاص — أداة تدريب، راجعها مع المشرف.')}</p>`;
      return h;
    });
  }
  A.acts.calcj = (el) => { if (!A.isPremium() && el.dataset.id !== A.FREE_JOINT) return A.paywall('Only the shoulder is free in the calculator. All joints are part of Premium.', 'في الحاسبة الكتف بس مجاني. باقي المفاصل ضمن النسخة المميزة.'); st().j = el.dataset.id; Store.save(); open(); };
  A.acts.calcclear = () => { if (!confirm(T('Clear all the entered data?', 'مسح كل البيانات المدخلة؟'))) return; Store.d.calc = blank(); Store.save(); open(); };
  document.addEventListener('input', (ev) => {
    const el = ev.target; if (!el.dataset || !el.dataset.calc || !el.closest('#modalBody')) return;
    const c = st(), k = el.dataset.calc;
    if (k === 'name' || k === 'age' || k === 'side' || k === 'note') c.pt[k] = el.value;
    else {
      const d = jd(el.dataset.j), i = el.dataset.i;
      if (k === 'm') { if (el.value) d.mmt[i] = el.value; else delete d.mmt[i]; }
      else {
        const v = d.rom[i] || (d.rom[i] = {}); v[k] = el.value; if (!v.a && !v.p) delete d.rom[i];
        const j = J().find((x) => x.id === el.dataset.j), s = status(j.rom[i][2], num((d.rom[i] || {}).a), num((d.rom[i] || {}).p));
        const cell = document.getElementById('cp_' + i); if (cell) { cell.textContent = s.pct == null ? '—' : s.pct + '%'; cell.className = 'calc-pc ' + s.k; }
      }
    }
    Store.save();
  });

  /* ───────── PDF ───────── */
  const FAM = 'system-ui,-apple-system,"Segoe UI",Tahoma,"Noto Naskh Arabic",Arial,sans-serif';
  const isAr = (s) => /[؀-ۿ]/.test(s);
  const COL = { ink: '#000B33', mut: '#4A5580', acc: '#4A5580', good: '#2e9e5b', warn: '#c98200', bad: '#d64550', line: '#DDD6C4', soft: '#F8F4EA' };
  function items() {
    const c = st(), out = [];
    for (const j of J()) {
      const d = jd(j.id), rr = j.rom.map((r, i) => [r, d.rom[i]]).filter(([, v]) => v), mm = j.mmt.map((m, i) => [m, d.mmt[i]]).filter(([, g]) => g);
      if (!rr.length && !mm.length) continue;
      out.push({ t: 'joint', h: 76, j });
      if (rr.length) { out.push({ t: 'romh', h: 48 }); rr.forEach(([r, v]) => out.push({ t: 'rom', h: 52, r, v })); out.push({ t: 'gap', h: 14 }); }
      if (mm.length) { out.push({ t: 'mmth', h: 48 }); mm.forEach(([m, g]) => out.push({ t: 'mmt', h: 52, m, g })); out.push({ t: 'gap', h: 14 }); }
      out.push({ t: 'gap', h: 18 });
    }
    return out;
  }
  function renderPages() {
    const c = st(), rtl = ar(), list = items(); if (!list.length) return null;
    const pages = []; let cur = [], y = 470;
    for (const it of list) { if (y + it.h > H - 140) { pages.push(cur); cur = []; y = 150; } cur.push([it, y]); y += it.h; }
    pages.push(cur);
    return pages.map((pg, pi) => {
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
      const X = (px, w = 0) => (rtl ? W - px - w : px);
      const rect = (px, py, w, h, col) => { x.fillStyle = col; x.fillRect(X(px, w), py, w, h); };
      const text = (s, px, py, o = {}) => {
        s = String(s); x.font = `${o.b ? 700 : 500} ${o.s || 26}px ${FAM}`; x.fillStyle = o.c || COL.ink; x.textBaseline = 'middle'; x.direction = isAr(s) ? 'rtl' : 'ltr';
        const al = o.al || 'start'; let ax, ta;
        if (al === 'end') { ax = rtl ? px : W - px; ta = rtl ? 'left' : 'right'; } else { ax = rtl ? W - px : px; ta = rtl ? 'right' : 'left'; }
        x.textAlign = ta; x.fillText(s, ax, py, o.w);
      };
      x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
      rect(0, 0, W, pi === 0 ? 190 : 110, '#1b2550');
      text('Anatovia', M, pi === 0 ? 78 : 55, { s: pi === 0 ? 56 : 40, b: 1, c: '#fff' });
      text(T('ROM & MMT assessment', 'تقييم مدى الحركة والقوة العضلية'), M, pi === 0 ? 138 : 55, { s: 30, c: '#b9c4ff', al: pi === 0 ? 'start' : 'end' });
      if (pi === 0) {
        const side = { R: T('Right', 'يمين'), L: T('Left', 'شمال'), B: T('Both', 'الاتنين') }[c.pt.side];
        rect(M, 225, CW, 200, COL.soft);
        text(T('Patient', 'المريض'), M + 30, 262, { s: 24, c: COL.mut }); text(c.pt.name || '—', M + 30, 304, { s: 38, b: 1, w: 560 });
        text(T('Age', 'السن'), M + 640, 262, { s: 24, c: COL.mut }); text(c.pt.age || '—', M + 640, 304, { s: 34, b: 1 });
        text(T('Side', 'الجهة'), M + 800, 262, { s: 24, c: COL.mut }); text(side, M + 800, 304, { s: 34, b: 1 });
        text(T('Date', 'التاريخ'), M + 960, 262, { s: 24, c: COL.mut }); text(new Date().toLocaleDateString('en-GB'), M + 960, 304, { s: 30, b: 1 });
        text(c.pt.note ? c.pt.note.replace(/\s+/g, ' ').slice(0, 110) : '', M + 30, 372, { s: 26, c: COL.mut, w: CW - 60 });
      }
      for (const [it, yy] of pg) {
        const cy = yy + it.h / 2;
        if (it.t === 'joint') { rect(M, yy + 8, CW, it.h - 12, COL.acc); text(T(it.j.en, it.j.ar), M + 24, cy + 2, { s: 34, b: 1, c: '#fff' }); }
        else if (it.t === 'romh') { rect(M, yy, CW, it.h - 4, COL.soft); [[T('Movement', 'الحركة'), 16], [T('Normal', 'الطبيعي'), 400], [T('Active', 'نشط'), 640], [T('Passive', 'سلبي'), 770], ['%', 900], [T('Status', 'الحالة'), 980]].forEach(([s, px]) => text(s, M + px, cy, { s: 23, b: 1, c: COL.mut })); }
        else if (it.t === 'rom') {
          const s = status(it.r[2], num(it.v.a), num(it.v.p));
          rect(M, yy + it.h - 3, CW, 2, COL.line);
          text(T(it.r[0], it.r[1]), M + 16, cy, { s: 25, b: 1, w: 370 }); text(normTxt(it.r[2]), M + 400, cy, { s: 23, c: COL.mut, w: 225 });
          text(it.v.a ? it.v.a + '°' : '—', M + 640, cy, { s: 26, b: 1 }); text(it.v.p ? it.v.p + '°' : '—', M + 770, cy, { s: 26 });
          text(s.pct == null ? '—' : s.pct + '%', M + 900, cy, { s: 26, b: 1, c: COL[s.k] || COL.ink }); text(s.txt, M + 980, cy, { s: 21, c: COL[s.k] || COL.mut, w: 150 });
        } else if (it.t === 'mmth') { rect(M, yy, CW, it.h - 4, COL.soft); [[T('Movement', 'الحركة'), 16], [T('Main muscles', 'العضلات الرئيسية'), 300], [T('Roots', 'الجذور'), 830], [T('Grade', 'الدرجة'), 990]].forEach(([s, px]) => text(s, M + px, cy, { s: 23, b: 1, c: COL.mut })); }
        else if (it.t === 'mmt') {
          const g = parseFloat(it.g), col = g >= 4 ? COL.good : g >= 3 ? COL.warn : COL.bad;
          rect(M, yy + it.h - 3, CW, 2, COL.line);
          text(T(it.m[0], it.m[1]), M + 16, cy, { s: 25, b: 1, w: 270 }); text(T(it.m[2], it.m[3]), M + 300, cy, { s: 21, c: COL.mut, w: 510 });
          text(it.m[4], M + 830, cy, { s: 22, c: COL.mut, w: 140 }); text(it.g + ' / 5', M + 990, cy, { s: 28, b: 1, c: col });
        }
      }
      rect(0, H - 70, W, 70, '#1b2550');
      text('ibrahimsaeed11.github.io/Anatovia', M, H - 35, { s: 22, c: '#b9c4ff' });
      text(`${T('Practice record — not a clinical document', 'سجل تدريبي — مش وثيقة طبية')} · ${pi + 1}/${pages.length}`, M, H - 35, { s: 22, c: '#b9c4ff', al: 'end' });
      return cv;
    });
  }
  function makePdf(jpgs, w, h) {
    const enc = new TextEncoder(), parts = [], offs = []; let len = 0; const n = jpgs.length;
    const push = (v) => { const u = typeof v === 'string' ? enc.encode(v) : v; parts.push(u); len += u.length; };
    const obj = (id, body, stream) => { offs[id] = len; push(`${id} 0 obj\n${body}\n`); if (stream) { push('stream\n'); push(stream); push('\nendstream\n'); } push('endobj\n'); };
    push('%PDF-1.4\n');
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, `<< /Type /Pages /Kids [${jpgs.map((_, i) => `${3 + 3 * i} 0 R`).join(' ')}] /Count ${n} >>`);
    jpgs.forEach((jpg, i) => {
      const b = 3 + 3 * i, cs = enc.encode('q 595 0 0 842 0 0 cm /Im0 Do Q');
      obj(b, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 ${b + 1} 0 R >> >> /Contents ${b + 2} 0 R >>`);
      obj(b + 1, `<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>`, jpg);
      obj(b + 2, `<< /Length ${cs.length} >>`, cs);
    });
    const total = 3 + 3 * n, xr = len; let tab = `xref\n0 ${total}\n0000000000 65535 f \n`;
    for (let i = 1; i < total; i++) tab += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
    push(tab + `trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`);
    return new Blob(parts, { type: 'application/pdf' });
  }
  const blobOf = (cv) => new Promise((res) => cv.toBlob((b) => res(b), 'image/jpeg', 0.92));
  function save(blob, name, type) {
    const file = new File([blob], name, { type });
    const done = () => { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); A.toast(T('Saved', 'تم الحفظ')); };
    try { if (navigator.canShare && navigator.canShare({ files: [file] })) return navigator.share({ files: [file], title: 'Anatovia' }).catch((e) => { if (!e || e.name !== 'AbortError') done(); }); } catch (e) { /* fall back */ }
    done();
  }
  let last = null;
  A.acts.calcpdf = async () => {
    if (!A.isPremium()) return A.paywall('Exporting the assessment PDF is part of Premium.', 'تصدير ملف PDF للتقييم ضمن النسخة المميزة.');
    const cvs = renderPages();
    if (!cvs) return A.toast(T('Enter at least one measurement first', 'أدخل قياس واحد على الأقل الأول'));
    A.toast(T('Preparing the PDF…', 'جارِ تجهيز الملف…'), 1500);
    try {
      const jbs = await Promise.all(cvs.map(blobOf)), jpgs = await Promise.all(jbs.map(async (b) => new Uint8Array(await b.arrayBuffer())));
      if (last && last.url) URL.revokeObjectURL(last.url);
      last = { pdf: makePdf(jpgs, W, H), url: URL.createObjectURL(jbs[0]), n: cvs.length };
    } catch (e) { return A.toast(T('Could not build the PDF', 'تعذّر إنشاء الملف')); }
    A.modal(() => `<h2>📄 ${T('Assessment PDF', 'ملف التقييم')}</h2><img src="${last.url}" alt="page 1" style="width:100%;border-radius:12px;border:1px solid var(--line);margin-bottom:12px">` +
      `<p class="tiny">${last.n} ${T('page(s)', 'صفحة')}</p><div class="row"><button class="btn primary" data-act="calcsave">⬇️ ${T('Download PDF', 'تنزيل PDF')}</button><button class="btn" data-act="calcsh">📤 ${T('Share', 'مشاركة')}</button><button class="btn" data-act="calc">‹ ${T('Back', 'رجوع')}</button></div>`);
  };
  A.acts.calcsave = () => { if (last) A.dl(last.pdf, 'anatovia-rom-mmt.pdf'); };
  A.acts.calcsh = () => { if (last) A.shareFile(last.pdf, 'anatovia-rom-mmt.pdf', 'application/pdf'); };
  /* ───────── ب1: outcome measures (score → interpretation). Practice tool: instruments are summarised by their domain names and scoring rules, not reproduced. Draft - pending physiotherapist review. ───────── */
  const OMS = (() => {
    const lvl = (v, cuts) => { for (const c of cuts) if (v <= c[0]) return c; return cuts[cuts.length - 1]; };
    const sel = (k, en, ar, opts) => ({ k, en, ar, t: 'sel', opts });                       // opts: [[value, en, ar]]
    const scale = (k, en, ar, max, lo, hi) => ({ k, en, ar, t: 'sel', opts: Array.from({ length: max + 1 }, (_, i) => [i, i === 0 && lo ? i + ' – ' + lo[0] : i === max && hi ? i + ' – ' + hi[0] : String(i), i === 0 && lo ? i + ' – ' + lo[1] : i === max && hi ? i + ' – ' + hi[1] : String(i)]) });
    const sumF = (fs, v) => { let s = 0, n = 0; fs.forEach((f) => { if (v[f.k] !== undefined && v[f.k] !== '') { s += +v[f.k]; n++; } }); return { s, n }; };
    const pct = (x) => Math.round(x * 10) / 10;
    const O = [];
    O.push({ id: 'vas', free: 1, en: 'Pain scale (VAS / NPRS)', ar: 'مقياس الألم (VAS / NPRS)', sub: ['0–10 pain intensity', 'شدة الألم من 0 إلى 10'],
      f: [{ k: 'v', t: 'range', min: 0, max: 10, en: 'Pain now (0 = none, 10 = worst imaginable)', ar: 'الألم دلوقتي (0 = مفيش، 10 = أسوأ ألم ممكن)' }],
      calc: (v) => { if (v.v === undefined || v.v === '') return null; const n = +v.v, c = n === 0 ? ['none', 'good', 'لا ألم'] : n <= 3 ? ['mild', 'good', 'خفيف'] : n <= 6 ? ['moderate', 'warn', 'متوسط'] : ['severe', 'bad', 'شديد'];
        return { main: n + ' / 10', k: c[1], i: [c[0].charAt(0).toUpperCase() + c[0].slice(1) + ' pain', 'ألم ' + c[2]] }; },
      how: ['Ask the patient to mark or state the number that matches the pain at rest, during the movement and at its worst. Record the same item every visit. A change of about 2 points (or 30%) is commonly regarded as clinically meaningful.', 'اسأل المريض عن رقم الألم وقت الراحة وأثناء الحركة وأسوأ ألم. سجّل نفس البند كل زيارة. تغيّر حوالي نقطتين (أو 30%) بيُعتبر ذو معنى إكلينيكي.'] });
    const ODI = ['Pain intensity', 'Personal care (washing, dressing)', 'Lifting', 'Walking', 'Sitting', 'Standing', 'Sleeping', 'Sex life', 'Social life', 'Travelling'], ODIAR = ['شدة الألم', 'العناية الشخصية', 'الرفع', 'المشي', 'الجلوس', 'الوقوف', 'النوم', 'الحياة الجنسية', 'الحياة الاجتماعية', 'السفر'];
    O.push({ id: 'odi', en: 'Oswestry Disability Index (low back)', ar: 'مؤشر أوزويستري للعجز (أسفل الضهر)', sub: ['10 sections, 0–5 each', '10 بنود، من 0 إلى 5 لكل بند'],
      f: ODI.map((e, i) => scale('i' + i, e, ODIAR[i], 5, ['no limitation', 'مفيش تأثير'], ['most severe', 'أشد تأثير'])),
      calc(v) { const r = sumF(this.f, v); if (r.n < 9) return null; const p = pct((100 * r.s) / (5 * r.n)), c = lvl(p, [[20, 'good', 'Minimal disability', 'عجز بسيط'], [40, 'warn', 'Moderate disability', 'عجز متوسط'], [60, 'bad', 'Severe disability', 'عجز شديد'], [80, 'bad', 'Crippled', 'عجز مقعد'], [100, 'bad', 'Bed-bound or exaggerating', 'طريح الفراش أو مبالغة']]);
        return { main: p + '%  (' + r.s + '/' + 5 * r.n + ')', k: c[1], i: [c[2], c[3]] }; },
      how: ['Each section is scored 0 (no limitation) to 5 (most severe). If one section is skipped, divide by the maximum of the answered sections. Change of about 10 percentage points is often used as the minimal clinically important difference (varies by population).', 'كل بند من 0 (مفيش تأثير) إلى 5 (أشد تأثير). لو بند اتخطى اقسم على الحد الأقصى للبنود المجاب عنها. تغيّر حوالي 10 نقط مئوية بيُستخدم كأقل فرق مهم إكلينيكياً (بيختلف بين الفئات).'] });
    const NDI = ['Pain intensity', 'Personal care', 'Lifting', 'Reading', 'Headaches', 'Concentration', 'Work', 'Driving', 'Sleeping', 'Recreation'], NDIAR = ['شدة الألم', 'العناية الشخصية', 'الرفع', 'القراءة', 'الصداع', 'التركيز', 'الشغل', 'السواقة', 'النوم', 'الترفيه'];
    O.push({ id: 'ndi', en: 'Neck Disability Index', ar: 'مؤشر عجز الرقبة (NDI)', sub: ['10 sections, 0–5 each', '10 بنود، من 0 إلى 5 لكل بند'],
      f: NDI.map((e, i) => scale('i' + i, e, NDIAR[i], 5, ['no limitation', 'مفيش تأثير'], ['most severe', 'أشد تأثير'])),
      calc(v) { const r = sumF(this.f, v); if (r.n < 9) return null; const p = pct((100 * r.s) / (5 * r.n)), c = lvl(p, [[8, 'good', 'No disability', 'مفيش عجز'], [28, 'good', 'Mild disability', 'عجز خفيف'], [48, 'warn', 'Moderate disability', 'عجز متوسط'], [64, 'bad', 'Severe disability', 'عجز شديد'], [100, 'bad', 'Complete disability', 'عجز كامل']]);
        return { main: p + '%  (' + r.s + '/' + 5 * r.n + ')', k: c[1], i: [c[2], c[3]] }; },
      how: ['Score each section 0–5; the total (0–50) is also shown as a percentage. Use for neck pain, whiplash and cervical radiculopathy; repeat at intervals to show change.', 'قيّم كل بند من 0 إلى 5؛ والمجموع (0–50) بيتحول لنسبة مئوية. استخدمه لألم الرقبة والسوط وجذور الرقبة وكرر القياس لتوضيح التغيّر.'] });
    O.push({ id: 'dash', en: 'DASH / QuickDASH (arm, shoulder, hand)', ar: 'DASH / QuickDASH (الذراع والكتف واليد)', sub: ['from the sum of the item responses', 'من مجموع إجابات البنود'],
      f: [{ k: 'n', t: 'num', min: 0, max: 30, en: 'Number of items answered (DASH 30, QuickDASH 11)', ar: 'عدد البنود المجاب عنها (DASH 30، وQuickDASH 11)' }, { k: 's', t: 'num', min: 0, max: 150, en: 'Sum of the item responses (each 1–5)', ar: 'مجموع الإجابات (كل بند من 1 إلى 5)' }, { k: 'tot', t: 'sel', en: 'Version', ar: 'النسخة', opts: [[30, 'DASH (30 items)', 'DASH (30 بند)'], [11, 'QuickDASH (11 items)', 'QuickDASH (11 بند)']] }],
      calc(v) { const n = +v.n, s = +v.s, tot = +v.tot; if (!v.n || !v.s || !tot || n < 1) return null; const need = tot === 30 ? 27 : 10; if (n < need) return { main: '—', k: 'bad', i: ['Too many missing items (need at least ' + need + ')', 'بنود ناقصة كتير (لازم ' + need + ' على الأقل)'] };
        if (s < n || s > 5 * n) return { main: '—', k: 'bad', i: ['The sum must be between ' + n + ' and ' + 5 * n, 'المجموع لازم يكون بين ' + n + ' و' + 5 * n] };
        const d = pct((s / n - 1) * 25), c = d <= 25 ? ['good', 'Low disability', 'عجز قليل'] : d <= 50 ? ['warn', 'Moderate disability', 'عجز متوسط'] : ['bad', 'High disability', 'عجز عالي'];
        return { main: d + ' / 100', k: c[0], i: [c[1], c[2]] }; },
      how: ['Score = ((sum ÷ number of answered items) − 1) × 25; 0 = no disability, 100 = most severe. At least 27 of 30 items (DASH) or 10 of 11 (QuickDASH) must be answered. A change of about 10 points is often regarded as meaningful. The categories shown are only a rough guide.', 'الدرجة = ((المجموع ÷ عدد البنود المجاب عنها) − 1) × 25؛ 0 = مفيش عجز و100 = أشد عجز. لازم 27 من 30 (DASH) أو 10 من 11 (QuickDASH) على الأقل. تغيّر حوالي 10 نقط ذو معنى. التصنيفات المعروضة إرشادية فقط.'] });
    O.push({ id: 'womac', en: 'WOMAC (hip / knee osteoarthritis)', ar: 'WOMAC (خشونة الورك والركبة)', sub: ['pain 0–20 · stiffness 0–8 · function 0–68', 'ألم 0–20 · تيبس 0–8 · وظيفة 0–68'],
      f: [{ k: 'p', t: 'num', min: 0, max: 20, en: 'Pain subscale (5 items, 0–4 each; max 20)', ar: 'بند الألم (5 بنود من 0–4؛ الحد الأقصى 20)' }, { k: 's', t: 'num', min: 0, max: 8, en: 'Stiffness subscale (2 items; max 8)', ar: 'بند التيبس (بندين؛ الحد الأقصى 8)' }, { k: 'f', t: 'num', min: 0, max: 68, en: 'Physical function subscale (17 items; max 68)', ar: 'بند الوظيفة (17 بند؛ الحد الأقصى 68)' }],
      calc(v) { if (['p', 's', 'f'].some((k) => v[k] === undefined || v[k] === '')) return null; const p = +v.p, s = +v.s, f = +v.f; if (p > 20 || s > 8 || f > 68) return { main: '—', k: 'bad', i: ['A value is above its maximum', 'قيمة أعلى من الحد الأقصى'] };
        const t = p + s + f, n = pct((100 * t) / 96); return { main: t + ' / 96  ·  ' + n + '%', k: n <= 25 ? 'good' : n <= 50 ? 'warn' : 'bad', i: ['Higher score = more pain, stiffness and disability', 'الدرجة الأعلى = ألم وتيبس وعجز أكتر'] }; },
      how: ['Likert version: pain 5 items, stiffness 2, function 17, each 0 (none) to 4 (extreme); total 0–96, normalised to 0–100%. Use before and after treatment; there is no single universal severity cut-off.', 'نسخة ليكرت: الألم 5 بنود، التيبس 2، الوظيفة 17، كل بند من 0 (مفيش) إلى 4 (شديد جداً)؛ المجموع 0–96 ويتحول لنسبة. استخدمه قبل وبعد العلاج؛ ومفيش حد تصنيف واحد متفق عليه.'] });
    const BG = [['Feeding', 'الأكل', [[0, 'unable', 'مش قادر'], [5, 'needs help', 'محتاج مساعدة'], [10, 'independent', 'مستقل']]], ['Bathing', 'الاستحمام', [[0, 'dependent', 'معتمد'], [5, 'independent', 'مستقل']]], ['Grooming', 'العناية بالمظهر', [[0, 'needs help', 'محتاج مساعدة'], [5, 'independent', 'مستقل']]], ['Dressing', 'اللبس', [[0, 'dependent', 'معتمد'], [5, 'needs help, does half', 'محتاج مساعدة'], [10, 'independent', 'مستقل']]], ['Bowels', 'الإخراج', [[0, 'incontinent', 'سلس'], [5, 'occasional accident', 'حادث أحياناً'], [10, 'continent', 'متحكم']]], ['Bladder', 'التبول', [[0, 'incontinent / catheter', 'سلس أو قسطرة'], [5, 'occasional accident', 'حادث أحياناً'], [10, 'continent', 'متحكم']]], ['Toilet use', 'استخدام الحمام', [[0, 'dependent', 'معتمد'], [5, 'needs some help', 'محتاج مساعدة'], [10, 'independent', 'مستقل']]], ['Transfers (bed ↔ chair)', 'الانتقال (سرير ↔ كرسي)', [[0, 'unable, no sitting balance', 'مش قادر'], [5, 'major help (1–2 people)', 'مساعدة كبيرة'], [10, 'minor help', 'مساعدة بسيطة'], [15, 'independent', 'مستقل']]], ['Mobility (level surface)', 'الحركة على أرض مستوية', [[0, 'immobile', 'مش بيتحرك'], [5, 'wheelchair independent', 'كرسي متحرك مستقل'], [10, 'walks with help of one person', 'يمشي بمساعدة شخص'], [15, 'independent (may use aid)', 'مستقل (ممكن بأداة)']]], ['Stairs', 'السلالم', [[0, 'unable', 'مش قادر'], [5, 'needs help', 'محتاج مساعدة'], [10, 'independent', 'مستقل']]]];
    O.push({ id: 'barthel', en: 'Barthel Index (daily living)', ar: 'مؤشر بارثل (الأنشطة اليومية)', sub: ['10 activities, total 0–100', '10 أنشطة، المجموع 0–100'],
      f: BG.map((b, i) => sel('i' + i, b[0], b[1], b[2])),
      calc(v) { const r = sumF(this.f, v); if (r.n < 10) return null; const c = lvl(r.s, [[20, 'bad', 'Total dependence', 'اعتماد كامل'], [60, 'bad', 'Severe dependence', 'اعتماد شديد'], [90, 'warn', 'Moderate dependence', 'اعتماد متوسط'], [99, 'good', 'Slight dependence', 'اعتماد بسيط'], [100, 'good', 'Independent', 'مستقل']]);
        return { main: r.s + ' / 100', k: c[1], i: [c[2], c[3]] }; },
      how: ['Score what the patient actually does, not what they could do. Common bands: 0–20 total, 21–60 severe, 61–90 moderate, 91–99 slight dependence, 100 independent (bands differ slightly between sources).', 'قيّم اللي المريض بيعمله فعلاً مش اللي ممكن يعمله. التصنيفات الشائعة: 0–20 كامل، 21–60 شديد، 61–90 متوسط، 91–99 بسيط، 100 مستقل (بتختلف شوية بين المراجع).'] });
    const BERG = [['Sitting to standing', 'من الجلوس للوقوف'], ['Standing unsupported', 'الوقوف بدون سند'], ['Sitting unsupported', 'الجلوس بدون سند'], ['Standing to sitting', 'من الوقوف للجلوس'], ['Transfers', 'الانتقال'], ['Standing with eyes closed', 'الوقوف وعينيه مقفولة'], ['Standing with feet together', 'الوقوف والقدمين مضمومتين'], ['Reaching forward with outstretched arm', 'مد الذراع للأمام'], ['Picking up an object from the floor', 'رفع شيء من الأرض'], ['Turning to look behind', 'الالتفات للخلف'], ['Turning 360°', 'لفة كاملة 360°'], ['Placing alternate foot on a stool', 'وضع القدم بالتبادل على كرسي'], ['Standing with one foot in front (tandem)', 'الوقوف بقدم أمام الأخرى'], ['Standing on one leg', 'الوقوف على رجل واحدة']];
    O.push({ id: 'berg', en: 'Berg Balance Scale', ar: 'مقياس بيرج للتوازن', sub: ['14 tasks, 0–4 each, total 0–56', '14 مهمة، من 0 إلى 4 لكل مهمة، المجموع 0–56'],
      f: BERG.map((b, i) => scale('i' + i, b[0], b[1], 4, ['unable', 'مش قادر'], ['independent', 'مستقل'])),
      calc(v) { const r = sumF(this.f, v); if (r.n < 14) return null; const c = r.s <= 20 ? ['bad', 'High fall risk (wheelchair-level balance)', 'خطر وقوع عالي'] : r.s <= 40 ? ['warn', 'Medium fall risk (walks with assistance)', 'خطر وقوع متوسط'] : ['good', 'Low fall risk', 'خطر وقوع قليل'];
        return { main: r.s + ' / 56', k: c[0], i: [c[1] + (r.s < 45 && r.s > 40 ? ' — below 45 suggests increased risk in older adults' : ''), c[2] + (r.s < 45 && r.s > 40 ? ' — أقل من 45 بيوحي بخطر أعلى عند كبار السن' : '')] }; },
      how: ['Each task is scored 0 (unable) to 4 (independent, meets the time/distance criteria). Bands: 0–20, 21–40, 41–56. Needs a chair, a stool, a ruler, a stopwatch; the examiner must follow the standard instructions.', 'كل مهمة من 0 (مش قادر) إلى 4 (مستقل وبيحقق الزمن أو المسافة). التصنيف: 0–20 و21–40 و41–56. محتاج كرسي وسلم صغير ومسطرة وساعة إيقاف، ولازم الفاحص يتبع التعليمات القياسية.'] });
    O.push({ id: 'tug', free: 1, en: 'Timed Up and Go (TUG)', ar: 'اختبار قم وامشي بالتوقيت (TUG)', sub: ['time in seconds', 'الزمن بالثواني'],
      f: [{ k: 't', t: 'num', min: 0, max: 300, step: 0.1, en: 'Time (s): stand from a chair, walk 3 m, turn, return and sit', ar: 'الزمن (ث): قوم من الكرسي وامشي 3 متر وارجع واقعد' }],
      calc: (v) => { if (v.t === undefined || v.t === '') return null; const t = +v.t, c = t < 10 ? ['good', 'Normal mobility (< 10 s)', 'حركة طبيعية (أقل من 10 ث)'] : t < 12 ? ['good', 'Mostly independent (10–11.9 s)', 'مستقل غالباً (10–11.9 ث)'] : t < 20 ? ['warn', 'At risk of falls (≥ 12 s)', 'معرض للوقوع (≥ 12 ث)'] : t < 30 ? ['bad', 'Reduced mobility – needs assessment (20–29 s)', 'حركة محدودة – يحتاج تقييم (20–29 ث)'] : ['bad', 'Dependent for mobility (≥ 30 s)', 'معتمد في الحركة (≥ 30 ث)'];
        return { main: t + ' s', k: c[0], i: [c[1], c[2]] }; },
      how: ['Use a standard armchair (~46 cm seat), a 3 m line, usual footwear and walking aid; time from "go" until the patient sits back. Cut-offs differ by source; ≥ 12 s is used in fall-risk screening of older adults.', 'استخدم كرسي بذراعين قياسي (حوالي 46 سم) وخط 3 متر والحذاء وأداة المشي المعتادة؛ احسب من كلمة "ابدأ" لحد ما يقعد. الحدود بتختلف بين المراجع؛ و≥ 12 ث بيُستخدم في فحص خطر الوقوع لكبار السن.'] });
    O.push({ id: '6mwt', en: '6-Minute Walk Test (6MWT)', ar: 'اختبار المشي 6 دقايق (6MWT)', sub: ['distance and predicted value', 'المسافة والقيمة المتوقعة'],
      f: [{ k: 'd', t: 'num', min: 0, max: 1200, en: 'Distance walked in 6 minutes (m)', ar: 'المسافة في 6 دقايق (متر)' }, { k: 'sex', t: 'sel', en: 'Sex', ar: 'النوع', opts: [['m', 'Male', 'ذكر'], ['f', 'Female', 'أنثى']] }, { k: 'age', t: 'num', min: 18, max: 100, en: 'Age (years)', ar: 'السن (سنة)' }, { k: 'h', t: 'num', min: 120, max: 220, en: 'Height (cm)', ar: 'الطول (سم)' }, { k: 'w', t: 'num', min: 30, max: 250, en: 'Weight (kg)', ar: 'الوزن (كجم)' }],
      calc: (v) => { if (['d', 'sex', 'age', 'h', 'w'].some((k) => v[k] === undefined || v[k] === '')) return null; const d = +v.d, a = +v.age, h = +v.h, w = +v.w;
        const pr = v.sex === 'm' ? 7.57 * h - 5.02 * a - 1.76 * w - 309 : 2.11 * h - 5.78 * a - 2.29 * w + 667, lln = pr - (v.sex === 'm' ? 153 : 139), p = Math.round((100 * d) / pr);
        return { main: d + ' m  ·  ' + p + '% of predicted', k: d >= lln ? 'good' : p >= 50 ? 'warn' : 'bad', i: ['Predicted ≈ ' + Math.round(pr) + ' m (lower limit ≈ ' + Math.round(lln) + ' m). ' + (d >= lln ? 'Within the expected range.' : 'Below the lower limit of normal.'), 'المتوقع ≈ ' + Math.round(pr) + ' م (الحد الأدنى ≈ ' + Math.round(lln) + ' م). ' + (d >= lln ? 'ضمن المتوقع.' : 'أقل من الحد الأدنى الطبيعي.')] }; },
      how: ['Walk back and forth on a flat 30 m corridor for 6 minutes at the patient\'s own pace; rests are allowed. Record the distance, and heart rate / SpO₂ / breathlessness before and after. Predicted values use the Enright & Sherrill equations (healthy adults); change of about 30 m is often cited as meaningful.', 'المريض يمشي رايح جاي في ممر مستوي 30 متر لمدة 6 دقايق بسرعته، ويُسمح بالراحة. سجّل المسافة والنبض والأكسجين وضيق النفس قبل وبعد. القيم المتوقعة من معادلات Enright وSherrill (بالغين أصحاء)؛ وتغيّر حوالي 30 متر بيُعتبر ذو معنى.'] });
    O.push({ id: 'mas', en: 'Modified Ashworth Scale (spasticity)', ar: 'مقياس أشوورث المعدّل (التشنج)', sub: ['resistance to passive movement', 'المقاومة للحركة السلبية'],
      f: [sel('g', 'Grade for the tested muscle group', 'الدرجة للمجموعة العضلية المفحوصة', [['0', '0 – no increase in tone', '0 – مفيش زيادة في الشد'], ['1', '1 – slight increase, a catch and release or minimal resistance at the end of range', '1 – زيادة بسيطة، طقة وإفلات أو مقاومة بسيطة في آخر المدى'], ['1+', '1+ – slight increase, a catch followed by minimal resistance through less than half of the range', '1+ – زيادة بسيطة، طقة ثم مقاومة بسيطة أقل من نص المدى'], ['2', '2 – marked increase through most of the range, easy to move', '2 – زيادة واضحة في معظم المدى والحركة سهلة'], ['3', '3 – considerable increase, passive movement difficult', '3 – زيادة كبيرة والحركة السلبية صعبة'], ['4', '4 – rigid in flexion or extension', '4 – متصلب في الثني أو البسط']])],
      calc: (v) => { if (!v.g) return null; const g = v.g, c = g === '0' ? ['good', 'No spasticity', 'مفيش تشنج'] : g === '1' || g === '1+' ? ['warn', 'Mild spasticity', 'تشنج خفيف'] : g === '2' ? ['warn', 'Moderate spasticity', 'تشنج متوسط'] : ['bad', 'Severe spasticity / rigidity', 'تشنج شديد أو تصلب'];
        return { main: 'MAS ' + g, k: c[0], i: [c[1], c[2]] }; },
      how: ['Move the limb passively through its range over about 1 second, at the same position and speed each time. Grade each muscle group (e.g. elbow flexors) separately; the grades are ordinal and cannot be added up.', 'حرّك الطرف سلبياً على مدى حوالي ثانية بنفس الوضع والسرعة كل مرة. قيّم كل مجموعة عضلية لوحدها (مثلاً ثانيات الكوع)؛ والدرجات ترتيبية ومينفعش تتجمع.'] });
    O.push({ id: 'gcs', free: 1, en: 'Glasgow Coma Scale', ar: 'مقياس غلاسكو للغيبوبة', sub: ['eye + verbal + motor, 3–15', 'العين + الكلام + الحركة، 3–15'],
      f: [sel('e', 'Eye opening (E)', 'فتح العين (E)', [[4, '4 – spontaneous', '4 – تلقائي'], [3, '3 – to sound', '3 – للصوت'], [2, '2 – to pressure', '2 – للضغط'], [1, '1 – none', '1 – لا يفتح']]), sel('v', 'Verbal response (V)', 'الاستجابة الكلامية (V)', [[5, '5 – oriented', '5 – متوجه'], [4, '4 – confused', '4 – مشوش'], [3, '3 – words', '3 – كلمات'], [2, '2 – sounds', '2 – أصوات'], [1, '1 – none', '1 – لا يتكلم']]), sel('m', 'Motor response (M)', 'الاستجابة الحركية (M)', [[6, '6 – obeys commands', '6 – ينفذ الأوامر'], [5, '5 – localises pain', '5 – يحدد مكان الألم'], [4, '4 – withdraws', '4 – يسحب'], [3, '3 – abnormal flexion', '3 – ثني غير طبيعي'], [2, '2 – extension', '2 – بسط'], [1, '1 – none', '1 – لا حركة']])],
      calc(v) { const r = sumF(this.f, v); if (r.n < 3) return null; const c = r.s >= 13 ? ['good', 'Mild head injury (13–15)', 'إصابة خفيفة (13–15)'] : r.s >= 9 ? ['warn', 'Moderate (9–12)', 'متوسطة (9–12)'] : ['bad', 'Severe (3–8): urgent airway / emergency care', 'شديدة (3–8): عناية طوارئ وتأمين مجرى الهواء'];
        return { main: r.s + ' / 15  (E' + v.e + ' V' + v.v + ' M' + v.m + ')', k: c[0], i: [c[1], c[2]] }; },
      how: ['Record the best response in each domain and report them separately (e.g. E3 V4 M5 = 12). Reassess repeatedly; a falling score is an emergency.', 'سجّل أفضل استجابة في كل مجال واكتبهم منفصلين (مثلاً E3 V4 M5 = 12). أعد التقييم باستمرار؛ والانخفاض في الدرجة حالة طوارئ.'] });
    const FIM = [['Eating', 'الأكل'], ['Grooming', 'العناية بالمظهر'], ['Bathing', 'الاستحمام'], ['Dressing – upper body', 'لبس الجزء العلوي'], ['Dressing – lower body', 'لبس الجزء السفلي'], ['Toileting', 'الحمام'], ['Bladder management', 'التحكم في المثانة'], ['Bowel management', 'التحكم في الأمعاء'], ['Transfer: bed / chair', 'الانتقال: سرير / كرسي'], ['Transfer: toilet', 'الانتقال: حمام'], ['Transfer: tub / shower', 'الانتقال: بانيو / دش'], ['Walking / wheelchair', 'المشي / الكرسي المتحرك'], ['Stairs', 'السلالم'], ['Comprehension', 'الفهم'], ['Expression', 'التعبير'], ['Social interaction', 'التفاعل الاجتماعي'], ['Problem solving', 'حل المشكلات'], ['Memory', 'الذاكرة']];
    O.push({ id: 'fim', en: 'Functional Independence Measure (FIM)', ar: 'مقياس الاستقلال الوظيفي (FIM)', sub: ['18 items, 1–7 each, total 18–126', '18 بند، من 1 إلى 7 لكل بند، المجموع 18–126'],
      f: FIM.map((b, i) => scale('i' + i, b[0], b[1], 7, null, null).opts && { k: 'i' + i, en: b[0], ar: b[1], t: 'sel', opts: [[7, '7 – complete independence', '7 – استقلال كامل'], [6, '6 – modified independence (device)', '6 – استقلال معدّل (بأداة)'], [5, '5 – supervision / set-up', '5 – إشراف أو تجهيز'], [4, '4 – minimal assistance (≥ 75% by patient)', '4 – مساعدة بسيطة'], [3, '3 – moderate assistance (50–74%)', '3 – مساعدة متوسطة'], [2, '2 – maximal assistance (25–49%)', '2 – مساعدة كبيرة'], [1, '1 – total assistance (< 25%)', '1 – مساعدة كاملة']] }),
      calc(v) { const r = sumF(this.f, v); if (r.n < 18) return null; const mot = this.f.slice(0, 13).reduce((s, f) => s + +v[f.k], 0), cog = r.s - mot, c = lvl(r.s, [[36, 'bad', 'Total assistance', 'مساعدة كاملة'], [53, 'bad', 'Maximal assistance', 'مساعدة كبيرة'], [71, 'warn', 'Moderate assistance', 'مساعدة متوسطة'], [89, 'warn', 'Minimal assistance', 'مساعدة بسيطة'], [107, 'good', 'Supervision / modified independence', 'إشراف أو استقلال معدّل'], [126, 'good', 'Independent', 'مستقل']]);
        return { main: r.s + ' / 126  (motor ' + mot + '/91, cognitive ' + cog + '/35)', k: c[1], i: [c[2] + ' – broad bands, for orientation only', c[3] + ' – نطاقات تقريبية للتوجيه فقط'] }; },
      how: ['Motor subscale = first 13 items (13–91); cognitive = last 5 (5–35). Score the lowest performance seen over 24–72 hours. The official FIM instrument is licensed; this is a practice calculator using the item domains and the 1–7 scale.', 'المقياس الحركي = أول 13 بند (13–91)؛ والمعرفي = آخر 5 (5–35). قيّم أقل أداء خلال 24–72 ساعة. المقياس الرسمي FIM مرخّص؛ دي حاسبة تدريب بمجالات البنود ومقياس 1–7.'] });
    return O;
  })();
  const OS = { id: null, v: {} };
  const omField = (f, v) => {
    const lab = `<label style="display:block;font-weight:600;margin:12px 0 4px">${esc(T(f.en, f.ar))}</label>`;
    if (f.t === 'range') return lab + `<div style="display:flex;gap:10px;align-items:center"><input type="range" min="${f.min}" max="${f.max}" step="1" value="${v[f.k] === undefined ? 0 : v[f.k]}" data-oc="${f.k}" style="flex:1"><b id="ocv_${f.k}" style="min-width:26px;text-align:center">${v[f.k] === undefined ? '–' : v[f.k]}</b></div>`;
    if (f.t === 'num') return lab + `<input data-oc="${f.k}" inputmode="decimal" type="number" min="${f.min}" max="${f.max}" step="${f.step || 1}" value="${esc(v[f.k] === undefined ? '' : String(v[f.k]))}" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--surface2);color:inherit;font:inherit">`;
    return lab + `<select data-oc="${f.k}" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--surface2);color:inherit;font:inherit"><option value="">—</option>${f.opts.map((o) => `<option value="${esc(String(o[0]))}" ${String(v[f.k]) === String(o[0]) ? 'selected' : ''}>${esc(T(o[1], o[2]))}</option>`).join('')}</select>`;
  };
  const omResult = (m) => { const r = m.calc(OS.v), col = r ? { good: '#3dbb73', warn: '#e5a000', bad: '#ef5a66' }[r.k] : 'inherit';
    return r ? `<div id="ocres" style="margin:14px 0;padding:14px;border-radius:14px;border:1px solid var(--line);background:var(--surface2)"><div style="font-size:22px;font-weight:800;color:${col}">${esc(r.main)}</div><div style="margin-top:4px">${esc(T(r.i[0], r.i[1]))}</div></div>`
      : `<div id="ocres" style="margin:14px 0;padding:14px;border-radius:14px;border:1px dashed var(--line);opacity:.8">${T('Fill all the items to see the score.', 'اكمل كل البنود عشان تظهر الدرجة.')}</div>`; };
  function openOM(id) {
    if (!id) { OS.id = null; return A.modal(() => `<h2>📏 ${T('Outcome measures', 'مقاييس التقييم')}</h2><p class="lead">${T('Score the standard measures and read the interpretation. Practice tool.', 'احسب الدرجة للمقاييس القياسية واقرأ التفسير. أداة تدريب.')}</p><div class="hub">` +
      OMS.map((m) => `<button type="button" data-act="omopen" data-id="${m.id}"><span class="em">📏</span><span><b>${esc(T(m.en, m.ar))}</b><small>${esc(T(m.sub[0], m.sub[1]))}${m.free || A.isPremium() ? '' : ' 🔒'}</small></span></button>`).join('') +
      `</div><p class="tiny">${T('The questionnaires are summarised by their domains and scoring rules, not reproduced. Cut-offs vary between sources — confirm with your supervisor.', 'الاستبيانات ملخصة بمجالاتها وقواعد التصحيح مش منقولة حرفياً. الحدود بتختلف بين المراجع — راجع مشرفك.')}</p>`); }
    const m = OMS.find((x) => x.id === id); if (!m) return;
    if (!m.free && !A.isPremium()) return A.paywall('Most outcome measures are part of Premium (pain scale, TUG and Glasgow are free).', 'أغلب مقاييس التقييم ضمن النسخة المميزة (مقياس الألم وTUG وغلاسكو مجانية).');
    if (OS.id !== id) { OS.id = id; OS.v = {}; }
    A.modal(() => `<button type="button" class="btn" data-act="omopen" data-id="">← ${T('All measures', 'كل المقاييس')}</button><h2 style="margin-top:10px">📏 ${esc(T(m.en, m.ar))}</h2>` + m.f.map((f) => omField(f, OS.v)).join('') + omResult(m) +
      `<button type="button" class="btn primary wide" data-act="omnote">📝 ${T('Add the result to the patient note', 'ضيف النتيجة لملاحظات المريض')}</button><button type="button" class="btn wide" style="margin-top:8px" data-act="omreset">${T('Clear', 'مسح')}</button>` +
      `<h4>${T('How to apply and interpret', 'طريقة التطبيق والتفسير')}</h4><p class="tiny" style="font-size:13px;line-height:1.6">${esc(T(m.how[0], m.how[1]))}</p><p class="tiny">${T('Draft content — confirm with your supervisor.', 'محتوى مسودة — راجع مشرفك.')}</p>`);
  }
  A.acts.omopen = (el) => openOM(el.dataset.id);
  A.acts.omreset = () => { OS.v = {}; openOM(OS.id); };
  A.acts.omnote = () => { const m = OMS.find((x) => x.id === OS.id), r = m && m.calc(OS.v); if (!r) return A.toast(T('Complete the measure first', 'اكمل المقياس الأول')); const c = st(), line = (c.pt.note ? c.pt.note + '\n' : '') + `${m.en}: ${r.main} – ${r.i[0]}`; c.pt.note = line; Store.save(); A.toast(T('Added to the note in the calculator', 'اتضاف لملاحظات الحاسبة')); };
  document.addEventListener('input', (ev) => {
    const el = ev.target; if (!el.dataset || el.dataset.oc === undefined || !el.closest('#modalBody') || !OS.id) return;
    const m = OMS.find((x) => x.id === OS.id); if (!m) return; OS.v[el.dataset.oc] = el.value;
    const lab = $('ocv_' + el.dataset.oc); if (lab) lab.textContent = el.value;
    const box = $('ocres'); if (box) { const tmp = document.createElement('div'); tmp.innerHTML = omResult(m); box.replaceWith(tmp.firstChild); }
  });
  A.acts.om = () => openOM(null);
  A.hubExtra = A.hubExtra || {}; A.hubExtra.om = () => openOM(null);
  A.acts.calc = open;
  A.hubExtra = A.hubExtra || {}; A.hubExtra.calc = open;
})();
