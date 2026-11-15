/* headneck.js — "Head & neck 3D" for dentistry: the whole head and neck at full resolution (Z-Anatomy original meshes), with
   layers (bones, teeth, nose & sinuses, larynx, mouth & pharynx, eye & ear, muscles, brain, other), a sagittal-section slider
   (to look into the nasal cavity and sinuses) and tap-to-identify. Self-contained WebGL1 viewer. Each layer is a separate file
   (hn3d/hn_<layer>.bin) fetched only when it is switched on. Model: Z-Anatomy (github.com/LluisV/Z-Anatomy), CC BY-SA 4.0. */
'use strict';
window.__hnLoaded = true;
(function () {
  const T = (en, ar) => (S.lang === 'ar' ? ar : en);
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const waitFor = (fn, cb) => { const t0 = setInterval(() => { if (fn()) { clearInterval(t0); cb(); } }, 200); setTimeout(() => clearInterval(t0), 20000); };

  Object.assign(STR, {
    hn3d: { en: 'Head & neck 3D', ar: 'الرأس والرقبة 3D' },
    hn3dSub: { en: 'Full-detail head and neck: layers, nose & sinuses, section', ar: 'الرأس والرقبة بأعلى جودة: طبقات، الأنف والجيوب، مقطع' },
  });

  /* layer → [en, ar, colour, on by default] */
  const LAYERS = [
    ['bone', 'Bones & skull', 'العظام والجمجمة', [0.90, 0.85, 0.72], 1],
    ['teeth', 'Teeth', 'الأسنان', [0.97, 0.96, 0.90], 1],
    ['nose', 'Nose & sinuses', 'الأنف والجيوب', [0.45, 0.78, 0.92], 1],
    ['mouth', 'Mouth & pharynx', 'الفم والبلعوم', [0.92, 0.52, 0.55], 1],
    ['larynx', 'Larynx', 'الحنجرة', [0.78, 0.70, 0.95], 1],
    ['eyear', 'Eye & ear', 'العين والأذن', [0.40, 0.80, 0.60], 0],
    ['muscle', 'Muscles', 'العضلات', [0.78, 0.30, 0.28], 0],
    ['brain', 'Brain', 'المخ', [0.93, 0.74, 0.74], 0],
    ['nerve', 'Nerves', 'الأعصاب', [0.98, 0.85, 0.25], 0],
    ['vessel', 'Vessels', 'الأوعية الدموية', [0.35, 0.50, 0.95], 0],
    ['misc', 'Other', 'تراكيب أخرى', [0.88, 0.76, 0.42], 0],
  ];
  const LKEY = LAYERS.map((l) => l[0]);

  const css = document.createElement('style');
  css.textContent = '.hnstage{position:relative;height:min(56vh,440px);border-radius:18px;overflow:hidden;background:radial-gradient(circle at 50% 38%,var(--surface2),var(--bg2));border:1px solid var(--line);touch-action:none}.hnstage canvas{width:100%;height:100%;display:block}' +
    '.hnmsg{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:20px;color:var(--muted);font-size:14px;pointer-events:none}' +
    '.hnlay{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 4px}.hnlay button{border:1px solid var(--line);background:var(--surface2);color:var(--text);border-radius:999px;padding:6px 12px;font-size:12.5px;font-family:inherit;cursor:pointer;display:flex;align-items:center;gap:6px}' +
    '.hnlay button i{width:10px;height:10px;border-radius:50%;background:var(--c);opacity:.35}.hnlay button.on{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}.hnlay button.on i{opacity:1;box-shadow:0 0 0 2px #fff6}' +
    '.hnlay button.busy{opacity:.6}.hnsec{margin:8px 0;display:flex;align-items:center;gap:10px}.hnsec input{flex:1}' +
    '.hncard{border:1px solid var(--line);background:var(--surface2);border-radius:14px;padding:10px 14px;margin:6px 0;min-height:44px}.hncard b{font-size:16px;display:block}.hncard small{color:var(--muted)}';
  document.head.appendChild(css);

  /* ───────── data ───────── */
  const cache = {};
  async function loadLayer(key) {
    if (cache[key]) return cache[key];
    const r = await fetch('hn3d/hn_' + key + '.bin');
    if (!r.ok) throw new Error('http ' + r.status);
    const buf = await r.arrayBuffer(), hl = new DataView(buf).getUint32(0, true);
    const hdr = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))), base = 4 + hl;
    const SKIP = /^(caudal|cranial|frontal|occipital)$/i;   /* Z-Anatomy orientation arrows, not anatomy */
    hdr.parts = hdr.parts.filter((p) => !(SKIP.test(p.en.trim()) && p.ni <= 60));
    hdr.parts.forEach((p) => {
      const m = /\.(?:[eo]\d*)?([lr])$/.exec(p.en); if (m) { p.en = p.en.slice(0, m.index); if (!p.side) p.side = m[1]; }
      p.en = p.en.trim();
      const o = base + p.o;
      p.q = new Uint16Array(buf, o, p.nv * 3); p.nq = new Int8Array(buf, o + p.nv * 6, p.nv * 4); p.idx = new Uint16Array(buf, o + p.nv * 10, p.ni);
    });
    return (cache[key] = hdr);
  }

  /* natural colours for the eye parts (iris colour is a draft choice) and see-through volumes */
  const SPECIAL = {
    'sclera': [[0.96, 0.95, 0.92]], 'iris': [[0.46, 0.27, 0.11]], 'lens': [[0.06, 0.05, 0.05]], 'retina': [[0.80, 0.34, 0.28]],
    'cornea': [[0.97, 0.97, 0.98], 0.10], 'vitreous body': [[0.75, 0.88, 0.95], 0.18], 'anterior segment of eyeball': [[0.97, 0.97, 0.98], 0.05], 'anterior chamber of eyeball': [[0.97, 0.97, 0.98], 0.04], 'suspensory ligament of eyeball': [[0.90, 0.84, 0.72], 0.35], 'posterior segment of eyeball': [[0.96, 0.95, 0.92], 0.0],
    'eyelashes': [[0.10, 0.07, 0.06]], 'hairs of eyebrow': [[0.16, 0.10, 0.07]], 'hairs of head': [[0.17, 0.11, 0.08]],
  };
  /* ───────── shaders ───────── */
  const VS = 'attribute vec3 aPos;attribute vec3 aNor;uniform mat4 uVP;uniform vec3 uLo;uniform vec3 uSpan;uniform vec3 uOff;varying vec3 vN;varying vec3 vP;' +
    'void main(){vec3 p=uLo+aPos*uSpan+uOff;vN=aNor;vP=p;gl_Position=uVP*vec4(p,1.0);}';
  const FS = 'precision mediump float;varying vec3 vN;varying vec3 vP;uniform vec3 uCol;uniform vec3 uEye;uniform float uClip;uniform float uClipX;uniform float uPick;uniform float uSel;uniform float uAlpha;' +
    'void main(){if(uClip>0.5&&vP.x<uClipX)discard;' +
    'if(uPick>0.5){gl_FragColor=vec4(uCol,1.0);return;}' +
    'vec3 n=normalize(vN);vec3 v=normalize(uEye-vP);if(dot(n,v)<0.0)n=-n;' +
    'vec3 l1=normalize(v+vec3(-.40,.60,.15));vec3 l2=normalize(v+vec3(.55,-.15,.25));' +
    'float d1=max(dot(n,l1),0.0),d2=max(dot(n,l2),0.0),f=max(dot(n,v),0.0);float hemi=.5+.5*n.y;' +
    'vec3 h1=normalize(l1+v);float sp=pow(max(dot(n,h1),0.0),64.0)*.30+pow(max(dot(n,h1),0.0),12.0)*.05;float rim=pow(1.0-f,2.5)*.14;' +
    'vec3 base=mix(uCol,vec3(1.0,.86,.2),uSel*.55);' +
    'float diff=(.30+.52*d1+.20*d2)*(.82+.28*hemi)*(.72+.28*f);' +
    'vec3 c=base*diff+vec3(sp)+base*rim;gl_FragColor=vec4(pow(min(c,vec3(1.0)),vec3(.92)),uAlpha);}';
  const sh = (gl, type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };

  let cur = null;
  function stop() { if (cur) { cur.dead = true; try { const x = cur.gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) { /* ignore */ } cur = null; } }

  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 1000) / 1000; };

  function viewer(cv) {
    const gl = cv.getContext('webgl', { antialias: true, alpha: true, preserveDrawingBuffer: false }) || cv.getContext('experimental-webgl');
    if (!gl) throw new Error('no webgl');
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl, gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl, gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error('link');
    gl.useProgram(pr);
    const loc = (n) => gl.getUniformLocation(pr, n), at = (n) => gl.getAttribLocation(pr, n);
    const U = { vp: loc('uVP'), lo: loc('uLo'), span: loc('uSpan'), off: loc('uOff'), col: loc('uCol'), eye: loc('uEye'), clip: loc('uClip'), clipX: loc('uClipX'), pick: loc('uPick'), sel: loc('uSel'), alpha: loc('uAlpha') };
    const aPos = at('aPos'), aNor = at('aNor');
    gl.enableVertexAttribArray(aPos); gl.enableVertexAttribArray(aNor);
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.clearColor(0, 0, 0, 0);
    const mk = (target, arr) => { const b = gl.createBuffer(); gl.bindBuffer(target, b); gl.bufferData(target, arr, gl.STATIC_DRAW); return b; };
    const st = { gl, dead: false, yaw: 0, pitch: 0.05, dist: (cv.clientWidth / Math.max(1, cv.clientHeight) < 0.8 ? 0.78 : 0.5), tx: 0, ty: 1.55, tz: 0.06, vx: 0, vy: 0, drag: false, auto: false, layers: {}, parts: [], sel: null, clip: false, clipX: 0, nextId: 1, byId: {}, lo: [9, 9, 9], hi: [-9, -9, -9] };
    st.addLayer = (key, data) => {
      const lay = LAYERS.find((l) => l[0] === key), col = lay[3], list = [];
      data.parts.forEach((p) => {
        const id = st.nextId++, j = hash(p.en + p.side), k = 0.88 + 0.24 * j;
        const o = { id, layer: key, en: p.en, ar: p.ar, side: p.side, n: p.ni, lo: p.lo, span: [p.hi[0] - p.lo[0], p.hi[1] - p.lo[1], p.hi[2] - p.lo[2]], col: [Math.min(1, col[0] * k), Math.min(1, col[1] * k), Math.min(1, col[2] * k)],
          pcol: [(id & 255) / 255, ((id >> 8) & 255) / 255, ((id >> 16) & 255) / 255], bp: mk(gl.ARRAY_BUFFER, p.q), bn: mk(gl.ARRAY_BUFFER, p.nq), bi: mk(gl.ELEMENT_ARRAY_BUFFER, p.idx) };
        for (let a = 0; a < 3; a++) { st.lo[a] = Math.min(st.lo[a], p.lo[a]); st.hi[a] = Math.max(st.hi[a], p.hi[a]); }
        const sp = SPECIAL[p.en.trim().toLowerCase()]; if (sp) { o.col = sp[0].slice(); if (sp[1] != null) o.alpha = sp[1]; }
        list.push(o); st.byId[id] = o;
      });
      st.layers[key] = { parts: list, on: true };
    };
    const size = () => { const d = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(2, Math.round(cv.clientWidth * d)), h = Math.max(2, Math.round(cv.clientHeight * d)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h); };
    const drawAll = (eye, vp, pick) => {
      gl.uniformMatrix4fv(U.vp, false, vp); gl.uniform3f(U.eye, eye[0], eye[1], eye[2]);
      gl.uniform1f(U.clip, st.clip ? 1 : 0); gl.uniform1f(U.clipX, st.clipX); gl.uniform1f(U.pick, pick ? 1 : 0);
      for (let pass = 0; pass < (pick ? 1 : 2); pass++) {
        if (pass === 1) { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); }
        for (const key in st.layers) {
          const L = st.layers[key]; if (!L.on) continue;
          L.parts.forEach((p) => {
            if (p.hid || (st.iso && st.sel && p !== st.sel)) return;
            if (pick && p.nopick) return;
            const a = p.alpha == null ? 1 : p.alpha; if (!pick && (a < 1) !== (pass === 1)) return;
            const c = pick ? p.pcol : p.col; gl.uniform3f(U.col, c[0], c[1], c[2]); gl.uniform1f(U.sel, p === st.sel ? 1 : 0); gl.uniform1f(U.alpha, pick ? 1 : a);
            gl.uniform3f(U.off, p.off ? p.off[0] : 0, p.off ? p.off[1] : 0, p.off ? p.off[2] : 0); gl.uniform3f(U.lo, p.lo[0], p.lo[1], p.lo[2]); gl.uniform3f(U.span, p.span[0], p.span[1], p.span[2]);
            gl.bindBuffer(gl.ARRAY_BUFFER, p.bp); gl.vertexAttribPointer(aPos, 3, gl.UNSIGNED_SHORT, true, 0, 0);
            gl.bindBuffer(gl.ARRAY_BUFFER, p.bn); gl.vertexAttribPointer(aNor, 3, gl.BYTE, true, 4, 0);
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, p.bi); gl.drawElements(gl.TRIANGLES, p.n, gl.UNSIGNED_SHORT, 0);
          });
        }
        if (pass === 1) { gl.depthMask(true); gl.disable(gl.BLEND); }
      }
    };
    const camMat = () => {
      const cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), cp = Math.cos(st.pitch), sp = Math.sin(st.pitch);
      const eye = [st.tx + st.dist * cp * sy, st.ty + st.dist * sp, st.tz + st.dist * cp * cy];
      return { eye, vp: mat4Mul(mat4Perspective(0.62, cv.width / cv.height, 0.02, 8), mat4LookAt(eye, [st.tx, st.ty, st.tz], [0, 1, 0])) };
    };
    let last = performance.now();
    function frame(now) {
      if (st.dead || !cv.isConnected || cv.offsetParent === null) { stop(); return; }
      const dt = Math.min(0.05, (now - last) / 1000); last = now; size();
      if (st.fly) { const f = st.fly, k = Math.min(1, dt * 6); st.tx += (f.tx - st.tx) * k; st.ty += (f.ty - st.ty) * k; st.tz += (f.tz - st.tz) * k; st.dist += (f.dist - st.dist) * k; if (Math.abs(f.dist - st.dist) < 0.002 && Math.abs(f.tx - st.tx) < 0.0005) st.fly = null; }
      if (st.drag) st.fly = null;
      if (!st.drag) { st.yaw += st.vy; st.pitch += st.vx; st.vy *= 0.92; st.vx *= 0.92; if (st.auto) st.yaw += dt * 0.3; }
      st.pitch = Math.max(-1.5, Math.min(1.5, st.pitch));
      const { eye, vp } = camMat();
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); drawAll(eye, vp, false);
      requestAnimationFrame(frame);
    }
    /* tap → identify: draw flat part-id colours to the canvas (not shown: read straight after, before the next frame) */
    st.pick = (x, y) => {
      size(); const { eye, vp } = camMat(); const d = Math.min(window.devicePixelRatio || 1, 2);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); drawAll(eye, vp, true);
      const px = new Uint8Array(4); gl.readPixels(Math.round(x * d), Math.round(cv.height - y * d), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); drawAll(eye, vp, false);
      const id = px[3] ? px[0] | (px[1] << 8) | (px[2] << 16) : 0; return id ? st.byId[id] : null;
    };
    const pts = new Map(); let pd = 0, down = null, moved = 0;
    cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); st.drag = true; st.auto = false; st.vx = st.vy = 0; if (pts.size === 1) { down = [e.clientX, e.clientY]; moved = 0; } if (pts.size === 2) { const [a, b] = [...pts.values()]; pd = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
    cv.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) return; const o = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size >= 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pd) st.dist = Math.max(0.18, Math.min(2.4, st.dist * pd / d)); pd = d; moved = 99; return; }
      const dx = e.clientX - o[0], dy = e.clientY - o[1]; moved += Math.abs(dx) + Math.abs(dy);
      if (e.shiftKey || e.buttons === 2) { const k = st.dist * 0.0012, cy = Math.cos(st.yaw), sy = Math.sin(st.yaw); st.tx -= dx * k * cy; st.tz += dx * k * sy; st.ty += dy * k; return; }
      st.yaw -= dx * 0.008; st.pitch += dy * 0.008; st.vy = -dx * 0.002; st.vx = dy * 0.002;
    });
    const up = (e) => {
      const wasTap = pts.size === 1 && moved < 6 && down; pts.delete(e.pointerId); pd = 0; if (!pts.size) st.drag = false;
      if (wasTap && st.onpick) { const r = cv.getBoundingClientRect(); st.onpick(st.pick(e.clientX - r.left, e.clientY - r.top)); }
    };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', (e) => { pts.delete(e.pointerId); pd = 0; if (!pts.size) st.drag = false; });
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    cv.addEventListener('wheel', (e) => { e.preventDefault(); st.dist = Math.max(0.18, Math.min(2.4, st.dist * (e.deltaY > 0 ? 1.1 : 0.9))); }, { passive: false });
    st.anyMod = () => st.parts0().some((p) => p.hid || p.off);
    st.parts0 = () => { const a = []; for (const k in st.layers) st.layers[k].parts.forEach((p) => a.push(p)); return a; };
    st.reset = () => { st.fly = null; st.yaw = 0; st.pitch = 0.05; st.dist = (cv.clientWidth / Math.max(1, cv.clientHeight) < 0.8 ? 0.78 : 0.5); st.tx = 0; st.ty = 1.55; st.tz = 0.06; st.vx = st.vy = 0; };
    requestAnimationFrame(frame);
    return st;
  }

  /* ───────── mode: the head & neck replaces the body inside the main view (same screen, same dock/tools) ───────── */
  const on = {}; LAYERS.forEach((l) => { on[l[0]] = !!l[4]; });
  const busy = {};
  const nm = (p) => (S.lang === 'ar' && p.ar ? p.ar : p.en);
  const sideTxt = (p) => (p.side === 'l' ? T('Left', 'أيسر') : p.side === 'r' ? T('Right', 'أيمن') : '');
  const mcss = document.createElement('style');
  mcss.textContent = '#hncv{position:absolute;inset:0;width:100%;height:100%;z-index:6;touch-action:none;background:radial-gradient(circle at 50% 42%,var(--surface2),var(--bg2))}' +
    '.dock.hnd{overflow-x:auto;scrollbar-width:none;justify-content:flex-start;gap:6px;padding:7px 12px;width:min(640px,calc(100% - 20px));-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 16px,#000 calc(100% - 16px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 16px,#000 calc(100% - 16px),transparent 100%)}.dock.hnd::-webkit-scrollbar{display:none}' +
    '.hnl{flex:0 0 auto;display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 13px 0 11px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--muted);font-family:inherit;font-size:12.5px;font-weight:600;line-height:1;white-space:nowrap;transition:background .15s,border-color .15s,color .15s}' +
    '.hnl i{width:11px;height:11px;border-radius:50%;background:var(--c);box-shadow:0 0 0 2px color-mix(in srgb,var(--c) 28%,transparent);opacity:.55;flex:none}' +
    '.hnl.on{color:var(--text);border-color:var(--c);background:color-mix(in srgb,var(--c) 20%,var(--surface))}.hnl.on i{opacity:1}.hnl.busy{opacity:.5}.hnl:active{transform:scale(.97)}' +
    '#hnsecw{position:absolute;z-index:7;left:50%;transform:translateX(-50%);bottom:calc(150px + env(safe-area-inset-bottom));width:min(320px,calc(100% - 110px))}#hnsecw input{width:100%}' +
    '#hnmsg{position:absolute;inset:0;z-index:8;display:grid;place-items:center;text-align:center;padding:20px;color:var(--muted);font-size:14px;pointer-events:none}';
  document.head.appendChild(mcss);

  const dockHtml = () => '<div class="dock hnd">' + LAYERS.map((l) => `<button class="hnl ${on[l[0]] ? 'on' : ''} ${busy[l[0]] ? 'busy' : ''}" data-act="hnlay" data-k="${l[0]}" style="--c:rgb(${l[3].map((v) => Math.round(v * 255)).join(',')})"><i></i><span>${T(l[1], l[2])}</span></button>`).join('') + '</div>';
  const ICO = {
    body: '<svg viewBox="0 0 24 24" class="ico"><circle cx="12" cy="5" r="2.5"/><path d="M12 8v7M8 10l4-1 4 1M9 21l3-6 3 6"/></svg>',
    sec: '<svg viewBox="0 0 24 24" class="ico"><path d="M12 3v18M5 7l14 10M5 17L19 7" stroke-dasharray="0"/></svg>',
    iso: '<svg viewBox="0 0 24 24" class="ico"><circle cx="12" cy="12" r="3.5"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>',
  };
  A.hnChips = () => {
    const tl = (act, icon, label, onn, dis) => `<button class="tl ${onn ? 'on' : ''}" data-act="${act}" title="${label}" aria-label="${label}" ${dis ? 'disabled style="opacity:.4"' : ''}>${icon}</button>`;
    const c = cur;
    return dockHtml() + '<div class="tools">' +
      tl('hnbody', ICO.body, T('Whole body', 'الجسم كامل'), false) +
      tl('hnsec', ICO.sec, T('Section', 'مقطع'), !!(c && c.clip)) +
      tl('hniso', ICO.iso, T('Isolate', 'اعزله'), !!(c && c.iso), !(c && c.sel)) +
      tl('hnreset', ICON.reset, T('Reset view', 'رجّع الزاوية'), false) +
      (c && c.anyMod() ? tl('hnall', ICON.all, T('Show all', 'اعرض الكل'), false) : '') + '</div>';
  };
  const refresh = () => { if (A.renderChips) A.renderChips(); };

  /* ───────── side panel: same look as the body model's panel ───────── */
  const nz = (x) => String(x).toLowerCase().replace(/\(.*?\)/g, '').replace(/\b(muscles?|bone|gland|tooth)\b/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  let catIdx = null, infoIdx = null;
  const catFind = (p) => {
    if (!catIdx) { catIdx = new Map(); (typeof P !== 'undefined' ? P : []).forEach((x) => { const k = nz(x.baseEn || x.en); (catIdx.get(k) || catIdx.set(k, []).get(k)).push(x); }); }
    const a = catIdx.get(nz(p.en)); if (!a) return null; return a.find((x) => x.side === p.side) || a.find((x) => !x.side) || a[0];
  };
  const infoFind = (p) => {
    if (!infoIdx) { infoIdx = new Map(); const I = window.HN_INFO || {}; Object.keys(I).forEach((k) => infoIdx.set(nz(k), I[k])); }
    return infoIdx.get(nz(p.en)) || null;
  };
  const dispName = (x) => { if (S.lang !== 'ar') return x.en; const c = catFind(x), i = infoFind(x); return (c && c.baseAr) || (i && i.ar) || x.ar || x.en; };
  const pid = (p) => 'hn:' + p.layer + ':' + p.en + (p.side ? '.' + p.side : '');
  const fact = (label, text) => (text ? `<div><b>${esc(label)}</b>${esc(text)}</div>` : '');
  const pr = (pair) => (pair ? pair[S.lang === 'ar' ? 1 : 0] : '');
  function panelHtml(p) {
    const c = catFind(p), inf = infoFind(p), st = Store.d, id = pid(p), L = LAYERS.find((l) => l[0] === p.layer);
    const ar = (c && c.baseAr) || (inf && inf.ar) || p.ar || '', en = (c && c.baseEn) || p.en;
    const t1 = S.lang === 'ar' ? (ar || en) : en, t2 = S.lang === 'ar' ? (ar ? en : '') : ar;
    const sum = (c && c.sum) || (inf && inf.s), facts = (c && c.facts && c.facts.length ? c.facts : (inf && inf.f)) || [], pt = inf && inf.p, m = (c && c.mu) || (inf && inf.mu);
    const tags = [`<span class="tag k">${T(L[1], L[2])}</span>`]; if (p.side) tags.push(`<span class="tag">${S.lang === 'ar' ? (p.side === 'l' ? 'يسار' : 'يمين') : (p.side === 'l' ? 'Left' : 'Right')}</span>`);
    let h = `<div class="pn-head"><h2 class="pn-title">${esc(t1)}</h2>${t2 ? `<p class="pn-sub">${esc(t2)}</p>` : ''}</div><div class="tags">${tags.join('')}</div>`;
    h += `<div class="actions"><button class="act" data-act="hnspeak">🔊 ${T('Pronounce', 'نطق')}</button>` +
      `<button class="act" data-act="hnexplain">🗣 ${T('Explain', 'شرح')}</button>` +
      `<button class="act ${st.learned[id] ? 'on' : ''}" data-act="hnlearn">✓ ${T('Learned', 'حفظتها')}</button>` +
      `<button class="act gold ${st.fav[id] ? 'on' : ''}" data-act="hnfav">★ ${T('Favourite', 'مفضلة')}</button>` +
      `<button class="act" data-act="hnhide">🙈 ${T('Hide (remove layer)', 'إخفاء (إزالة الطبقة)')}</button>` +
      `<button class="act ${cur && cur.iso ? 'on' : ''}" data-act="hniso">◎ ${T('Isolate', 'عزل')}</button>` +
      `<button class="act ${p.off ? 'on' : ''}" data-act="hnpull">⇱ ${p.off ? T('Put back', 'رجّعه') : T('Pull out', 'سحب للخارج')}</button></div>`;
    if (sum) h += `<p class="pn-sum">${esc(pr(sum))}</p>`;
    if (m) h += `<div class="mu">${fact(T('Origin', 'المنشأ'), pr([m[0], m[1]]))}${fact(T('Insertion', 'المرتكز'), pr([m[2], m[3]]))}${fact(T('Action', 'الحركة'), pr([m[4], m[5]]))}${fact(T('Nerve', 'العصب'), pr([m[6], m[7]]))}</div>`;
    if (facts.length) h += `<h4>${T('Key facts', 'معلومات مهمة')}</h4><ul class="facts">${facts.map((f) => `<li>${esc(pr(f))}</li>`).join('')}</ul>`;
    if (pt) h += `<h4>${T('Clinical note (dentistry)', 'ملاحظة سريرية (أسنان)')}</h4><div class="pt">${esc(pr(pt))}</div>`;
    if (!sum && !facts.length && !m) h += `<p class="tiny">${T('No description for this structure yet.', 'لسه مفيش شرح للتركيب ده.')}</p>`;
    else if (!c) h += `<p class="tiny">${T('Draft text — awaiting specialist review.', 'نص مسودة — بانتظار مراجعة متخصص.')}</p>`;
    /* related: the other side + other parts of the same layer sharing the last word of the name */
    if (cur) {
      const key = p.en.split(/\s+/).pop().toLowerCase(), rel = [];
      for (const k in cur.layers) cur.layers[k].parts.forEach((x) => { if (x !== p && rel.length < 10 && ((x.en === p.en && x.side !== p.side) || (x.layer === p.layer && x.en !== p.en && x.en.split(/\s+/).pop().toLowerCase() === key))) rel.push(x); });
      if (rel.length) h += `<h4>${T('Related parts', 'أجزاء مرتبطة')}</h4><div class="pills">${rel.map((x) => `<span class="pill2" data-act="hngoto" data-id="${x.id}">${esc(dispName(x))}${x.side ? ' · ' + (S.lang === 'ar' ? (x.side === 'l' ? 'يسار' : 'يمين') : (x.side === 'l' ? 'L' : 'R')) : ''}</span>`).join('')}</div>`;
    }
    h += `<h4>${T('Notes', 'ملاحظاتي')}</h4><textarea class="note" id="hnNote" placeholder="${esc(S.lang === 'ar' ? 'اكتب ملاحظتك هنا…' : 'Write your note here…')}">${esc(st.notes[id] || '')}</textarea>`;
    return h;
  }
  function showPanel(p) {
    const app = $('app'), pn = $('panel'), body = $('panelBody'); if (!app || !pn || !body) return;
    if (!p) { app.classList.remove('psel'); pn.classList.add('closed'); pn.classList.remove('peek'); return; }
    body.innerHTML = panelHtml(p); const nb = $('hnNote');
    if (nb) nb.addEventListener('input', () => { const s = Store.d, id = pid(p); if (nb.value.trim()) s.notes[id] = nb.value; else delete s.notes[id]; Store.save(); });
    app.classList.add('psel'); pn.classList.remove('closed', 'peek'); pn.classList.add('peek'); if (innerWidth < 900) pn.classList.remove('peek'); body.scrollTop = 0;
  }
  const flyTo = (p) => {
    if (!cur) return; const c = [(p.lo[0] + p.lo[0] + p.span[0]) / 2, (p.lo[1] + p.lo[1] + p.span[1]) / 2, (p.lo[2] + p.lo[2] + p.span[2]) / 2], r = Math.max(p.span[0], p.span[1], p.span[2]);
    cur.fly = { tx: c[0] + (p.off ? p.off[0] : 0), ty: c[1] + (p.off ? p.off[1] : 0), tz: c[2] + (p.off ? p.off[2] : 0), dist: Math.max(0.18, Math.min(0.9, r * 3.2 + 0.12)) };
  };
  function select(p) { if (!cur) return; cur.sel = p || null; if (!p) cur.iso = false; showPanel(p); refresh(); }

  function enter() {
    if (A.hnMode) return; stop();
    const view = $('view'), cv = document.createElement('canvas'); cv.id = 'hncv'; view.appendChild(cv);
    const msg = document.createElement('div'); msg.id = 'hnmsg'; msg.textContent = T('Loading…', 'جارِ التحميل…'); view.appendChild(msg);
    try { cur = viewer(cv); } catch (e) { cv.remove(); msg.textContent = T('Your device could not start the 3D view.', 'جهازك مقدرش يشغّل العرض 3D.'); setTimeout(() => msg.remove(), 3000); return; }
    const me = cur; A.hnMode = true; document.body.classList.add('hnm');
    ['gl', 'lm'].forEach((id) => { const e = $(id); if (e) e.style.visibility = 'hidden'; });
    me.onpick = (p) => { select(p); if (p) flyTo(p); };
    refresh();
    const first = LKEY.filter((k) => on[k]);
    Promise.all(first.map((k) => loadLayer(k).then((d) => { if (cur === me && !me.layers[k]) me.addLayer(k, d); })))
      .then(() => { if (msg.isConnected) msg.remove(); })
      .catch(() => { if (msg.isConnected) msg.textContent = T('Could not load the model — it needs an internet connection the first time.', 'مقدرناش نحمّل المجسم — أول مرة بيحتاج إنترنت.'); });
  }
  function leave() {
    if (!A.hnMode) return; showPanel(null); stop(); A.hnMode = false; document.body.classList.remove('hnm');
    ['hncv', 'hnsecw', 'hnmsg'].forEach((id) => { const e = $(id); if (e) e.remove(); });
    ['gl', 'lm'].forEach((id) => { const e = $(id); if (e) e.style.visibility = ''; });
    refresh(); window.dispatchEvent(new Event('resize'));
  }
  A.hnLeave = leave;
  A.acts.hnlay = async (el) => {
    const k = el.dataset.k; if (!cur || busy[k]) return;
    on[k] = !on[k];
    if (on[k] && !cur.layers[k]) {
      busy[k] = true; refresh();
      try { const d = await loadLayer(k); if (cur) cur.addLayer(k, d); } catch (e) { on[k] = false; A.toast && A.toast(T('Needs an internet connection the first time', 'محتاج إنترنت أول مرة')); }
      busy[k] = false;
    }
    if (cur && cur.layers[k]) cur.layers[k].on = on[k];
    refresh();
  };
  A.acts.hnsec = () => {
    if (!cur) return; cur.clip = !cur.clip; let w = $('hnsecw');
    if (cur.clip) {
      cur.clipX = 0; cur.yaw = -1.2;
      if (!w) { w = document.createElement('div'); w.id = 'hnsecw'; w.innerHTML = '<input type="range" id="hnsecr" min="-60" max="60" value="0" aria-label="section">'; $('view').appendChild(w); }
    } else { cur.clipX = 0; if (w) w.remove(); }
    refresh();
  };
  A.acts.hnreset = () => { if (cur) cur.reset(); };
  const sp = () => (cur && cur.sel) || null;
  /* voice: same device voices as the app's voice assistant (ar-EG in Arabic mode) */
  const canTalk = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  const say = (text, lang) => {
    if (!canTalk || !text) return;
    try {
      if (speechSynthesis.speaking) { speechSynthesis.cancel(); }
      const vs = speechSynthesis.getVoices(), w = lang.slice(0, 2).toLowerCase();
      const v = vs.find((x) => x.lang.replace('_', '-').toLowerCase() === lang.toLowerCase()) || vs.find((x) => x.lang.toLowerCase().startsWith(w)) || null;
      if (!v && w === 'ar' && vs.length) A.toast && A.toast('جهازك مفيهوش صوت عربي — جرّب Chrome أو Edge');
      const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.rate = w === 'ar' ? 0.95 : 0.9; if (v) u.voice = v; speechSynthesis.speak(u);
    } catch (e) { A.toast && A.toast(T('Voice is not available on this device', 'الصوت غير متاح على هذا الجهاز')); }
  };
  const clean = (t) => String(t || '').replace(/\s*\([^)]*\)/g, '').replace(/\s*[–-]\s*/g, '، ').replace(/\s+/g, ' ').trim();
  A.acts.hnspeak = () => { const p = sp(); if (!p) return; const ar = S.lang === 'ar'; say(clean(ar ? dispName(p) : p.en), ar ? 'ar-EG' : 'en-US'); };
  A.acts.hnexplain = () => {
    const p = sp(); if (!p) return; const ar = S.lang === 'ar', c = catFind(p), inf = infoFind(p);
    const sum = (c && c.sum) || (inf && inf.s), m = (c && c.mu) || (inf && inf.mu), facts = (c && c.facts && c.facts.length ? c.facts : (inf && inf.f)) || [];
    let t = clean(ar ? dispName(p) : p.en) + '. ';
    if (sum) t += pr(sum) + '. ';
    if (m) t += ar ? `الوظيفة: ${m[5]}. العصب: ${m[7]}. ` : `Action: ${m[4]}. Nerve: ${m[6]}. `;
    else if (facts[0]) t += pr(facts[0]) + '. ';
    if (inf && inf.p) t += pr(inf.p);
    if (!sum && !m && !facts.length) t += ar ? 'لسه مفيش شرح للتركيب ده.' : 'There is no description for this structure yet.';
    say(t.length > 520 ? t.slice(0, 520) : t, ar ? 'ar-EG' : 'en-US');
  };
  A.acts.hnlearn = () => { const p = sp(); if (!p) return; const s = Store.d, id = pid(p); if (s.learned[id]) delete s.learned[id]; else s.learned[id] = 1; Store.save(); Store.touchDay && Store.touchDay(); showPanel(p); };
  A.acts.hnfav = () => { const p = sp(); if (!p) return; const s = Store.d, id = pid(p); if (s.fav[id]) delete s.fav[id]; else s.fav[id] = 1; Store.save(); showPanel(p); };
  A.acts.hnhide = () => { const p = sp(); if (!p) return; p.hid = true; select(null); A.toast && A.toast(T('Hidden — tap Show all to bring it back', 'تم الإخفاء — اضغط «اعرض الكل» لإرجاعها')); };
  A.acts.hnpull = () => {
    const p = sp(); if (!p) return;
    if (p.off) p.off = null; else { const c = [p.lo[0] + p.span[0] / 2, p.lo[1] + p.span[1] / 2, p.lo[2] + p.span[2] / 2], d = [c[0], c[1] - 1.53, c[2] - 0.05], l = Math.hypot(d[0], d[1], d[2]) || 1; p.off = [d[0] / l * 0.06, d[1] / l * 0.06, d[2] / l * 0.06]; }
    flyTo(p); showPanel(p); refresh();
  };
  A.acts.hnall = () => { if (!cur) return; cur.parts0().forEach((p) => { p.hid = false; p.off = null; }); const p = sp(); if (p) showPanel(p); refresh(); };
  A.acts.hngoto = (el) => { if (!cur) return; const p = cur.byId[+el.dataset.id]; if (p) { if (!cur.layers[p.layer].on) { cur.layers[p.layer].on = true; on[p.layer] = true; } p.hid = false; select(p); flyTo(p); } };
  A.acts.hniso = () => { if (cur && cur.sel) { cur.iso = !cur.iso; refresh(); showPanel(cur.sel); } };
  A.acts.hnbody = leave;
  document.addEventListener('input', (e) => { if (e.target && e.target.id === 'hnsecr' && cur) cur.clipX = (+e.target.value) / 1000; });

  A.hn3dState = () => cur;
  waitFor(() => A.applyLang, () => { const po = A.onLang; A.onLang = () => { if (po) po(); if (A.hnMode) { refresh(); if (cur && cur.sel) showPanel(cur.sel); } }; });
  document.addEventListener('click', (ev) => { if (A.hnMode && ev.target.closest && ev.target.closest('#panelClose')) { ev.stopImmediatePropagation(); select(null); } }, true);
  waitFor(() => A.hubExtra && A.modal, () => { A.hubExtra.hn3d = () => { A.closeModal && A.closeModal(); enter(); }; });
})();
