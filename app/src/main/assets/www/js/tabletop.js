/* Tabletop — port do "mapa de RPG" do mestre (cenas fixas, tokens PNG/emoji, menu lateral, modo limpo).
   Fundo fixo (sem zoom/arrastar). Tempo real via Firebase (REST + SSE). Papéis: 'gm' e 'viewer' (tablet/jogador). */
(function () {
  const { uid } = OP;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const clean = (s) => String(s).replace(/[^a-z0-9]/gi, '');

  const SC = {
    town: { t: 'Vila São Bernardo', w: 2000, h: 2763 }, school_out: { t: 'Escola — Exterior', w: 2000, h: 1459 }, school_in: { t: 'Escola — Interior', w: 2000, h: 1594 },
    burger: { t: 'Apetite’s Burger', w: 1800, h: 1083 }, tech: { t: 'Doquetech', w: 1800, h: 1301 }, clinic: { t: 'Centro de Saúde', w: 1800, h: 966 },
    bar: { t: 'Bar da Li', w: 1800, h: 1073 }, bakery: { t: 'Panificadora Corcovado', w: 1800, h: 1092 }
  };
  const HS = { school_out: ['Escola', 640, 755, 265, 175], burger: ['Apetite’s Burger', 425, 1125, 140, 95], tech: ['Doquetech', 730, 585, 150, 80], clinic: ['Centro de Saúde', 500, 50, 200, 175], bar: ['Bar da Li', 515, 515, 125, 90], bakery: ['Panificadora', 60, 590, 170, 135] };
  const DEF = [['m1', 'Coroado'], ['m2', 'Rastejante'], ['m3', 'Rei de Espinhos'], ['m4', 'Espinhoso']].map(([u, n]) => ({ id: u, n, u }));
  const isDefKey = (k) => /^m[1-4]$/.test(k);

  /* ---------------- estado ---------------- */
  let S = { scene: 'town', tokens: {}, maps: [], mons: DEF.map((m) => ({ ...m })), hid: [] };
  const IMGC = new Map(); // chave -> dataURL (imagens enviadas)
  let loaded = false, saveTm = 0, sel = null, upKind = '', busy = false, edit = true, master = true;
  let W = 0, H = 0, ro = null, root = null, drag = null;
  const net = { role: 'local', url: '', room: '', es: null, cache: {}, dev: uid(), status: 'local', pushed: new Set(), want: new Set(), sent: new Map(), metaSig: '', first: true };

  function saveLocal() {
    if (net.role === 'viewer') return;
    clearTimeout(saveTm);
    saveTm = setTimeout(() => OP.meta.set('tt3', { scene: S.scene, tokens: S.tokens, maps: S.maps, mons: S.mons, hid: S.hid }), 300);
  }
  const keysUsed = () => { const k = new Set(); S.maps.forEach((m) => m.a && k.add(m.a)); S.mons.forEach((m) => k.add(m.u)); Object.values(S.tokens).forEach((l) => l.forEach((t) => t.u && k.add(t.u))); return [...k].filter((x) => !isDefKey(x)); };
  async function loadAll() {
    if (loaded) return; loaded = true;
    const s = await OP.meta.get('tt3', null);
    if (s) { S = Object.assign(S, s); S.hid = S.hid || []; }
    for (const k of keysUsed()) { const d = await OP.meta.get('tt3img:' + k, ''); if (d) IMGC.set(k, d); }
  }
  const putImg = async (key, data) => { IMGC.set(key, data); await OP.meta.set('tt3img:' + key, data); };

  /* ---------------- cenas / imagens ---------------- */
  function M(id) {
    const o = S.maps.find((m) => m.ov && m.id === id);
    if (SC[id]) { if (S.hid.includes(id)) return null; return o ? { t: SC[id].t, w: o.w, h: o.h } : SC[id]; }
    return S.maps.find((m) => m.id === id && !m.ov) || null;
  }
  function imgSrc(key) {
    if (!key) return '';
    if (isDefKey(key)) return 'img/monstros/' + key + '.webp';
    if (IMGC.has(key)) return IMGC.get(key);
    if (net.role === 'viewer') needImg(key);
    return '';
  }
  function sceneSrc(id) {
    const o = S.maps.find((m) => m.ov && m.id === id);
    if (o) return imgSrc(o.a);
    if (SC[id]) return 'img/mapas/' + id + '.webp';
    const m = S.maps.find((x) => x.id === id); return m ? imgSrc(m.a) : '';
  }

  /* ---------------- rede ---------------- */
  const base = () => net.url + '/salas/' + net.room;
  const b64u = (t) => btoa(unescape(encodeURIComponent(t))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unb64u = (t) => decodeURIComponent(escape(atob(t.replace(/-/g, '+').replace(/_/g, '/'))));
  function setStat(s) { net.status = s; ui(); }
  async function fput(path, data) {
    if (net.role === 'local') return true;
    try { const r = await fetch(base() + path + '.json', { method: 'PUT', body: JSON.stringify(data) }); if (!r.ok) throw 0; if (net.status !== 'on') setStat('on'); return true; }
    catch (e) { setStat('err'); return false; }
  }
  function setAt(cache, path, data) {
    const seg = path.split('/').filter(Boolean);
    if (!seg.length) return data == null ? {} : data;
    let o = cache;
    for (let i = 0; i < seg.length - 1; i++) { if (typeof o[seg[i]] !== 'object' || o[seg[i]] === null) o[seg[i]] = {}; o = o[seg[i]]; }
    if (data == null) delete o[seg[seg.length - 1]]; else o[seg[seg.length - 1]] = data;
    return cache;
  }
  async function detect() {
    const tc = await OP.meta.get('ttConn', null);
    if (tc && tc.u && tc.r) return { role: 'viewer', url: tc.u.replace(/\/+$/, ''), room: tc.r };
    if (OP.playerMode) { const f = OP.data.npcs.find((n) => n.jogador && n.live && n.live.url); if (f) return { role: 'viewer', url: f.live.url.replace(/\/+$/, ''), room: f.live.room }; }
    const u = await OP.meta.get('liveUrl', ''), r = await OP.meta.get('liveRoom', '');
    if (u && r && !OP.playerMode) return { role: 'gm', url: u.replace(/\/+$/, ''), room: r };
    return { role: 'local' };
  }
  async function connect() {
    const d = await detect();
    if (net.es && net.role === d.role && net.url === d.url && net.room === d.room) return;
    if (net.es) { net.es.close(); net.es = null; }
    Object.assign(net, { role: d.role, url: d.url || '', room: d.room || '', cache: {}, first: true });
    master = net.role !== 'viewer';
    if (net.role === 'local') { net.status = 'local'; return; }
    net.status = 'conn';
    const es = new EventSource(base() + '/mesa.json'); net.es = es;
    const ap = (ev, patch) => {
      try {
        const m = JSON.parse(ev.data);
        if (!patch && m.data === null) { const mm = /^\/tokens\/([^/]+)$/.exec(m.path); if (mm) { remoteDel(mm[1]); } }
        if (patch) Object.keys(m.data || {}).forEach((k) => setAt(net.cache, (m.path + '/' + k).replace(/\/+/g, '/'), m.data[k]));
        else net.cache = m.path === '/' ? m.data || {} : setAt(net.cache, m.path, m.data);
        if (net.status !== 'on') setStat('on');
        onNet();
      } catch (e) {}
    };
    es.addEventListener('put', (e) => ap(e, false)); es.addEventListener('patch', (e) => ap(e, true));
    es.onerror = () => setStat('err'); es.onopen = () => setStat('on');
  }
  const canon = (t, s) => JSON.stringify([s, +t.x.toFixed(4), +t.y.toFixed(4), +(t.z || 1).toFixed(3), t.u || '', t.e || '', t.c || '', t.r || 0, t.f ? 1 : 0]);
  const body = (t, s) => { const b = { s, x: +t.x.toFixed(4), y: +t.y.toFixed(4), z: t.z || 1, r: t.r || 0, f: t.f ? 1 : 0, t: Date.now(), _by: net.dev }; if (t.u) b.u = t.u; if (t.e) b.e = t.e; if (t.c) b.c = t.c; return b; };
  async function pushImgs() {
    for (const k of keysUsed()) if (IMGC.has(k) && !net.pushed.has(k)) { net.pushed.add(k); await fput('/mesaImg/' + k, IMGC.get(k)); }
  }
  let ptm = 0, wr = false, pend = false;
  function push() {
    saveLocal();
    if (net.role === 'local') return;
    pend = true; if (!ptm) ptm = setTimeout(() => { ptm = 0; flush(); }, 110);
  }
  async function flush() {
    if (wr || net.role === 'local') return; wr = true;
    try {
      do {
        pend = false;
        if (net.role === 'gm') await pushImgs();
        const cur = new Map(); for (const s in S.tokens) for (const t of S.tokens[s]) cur.set(t.id, [t, s]);
        for (const [id, [t, s]] of cur) { const j = canon(t, s); if (net.sent.get(id) !== j) { net.sent.set(id, j); await fput('/mesa/tokens/' + clean(id), body(t, s)); } }
        for (const id of [...net.sent.keys()]) if (!cur.has(id)) { net.sent.delete(id); await fput('/mesa/tokens/' + clean(id), null); }
        if (net.role === 'gm') { const sig = JSON.stringify([S.scene, S.maps, S.mons, S.hid]); if (sig !== net.metaSig) { net.metaSig = sig; await fput('/mesa/meta', { scene: S.scene, maps: S.maps, mons: S.mons, hid: S.hid, t: Date.now() }); } }
      } while (pend);
    } catch (e) { setStat('err'); }
    wr = false;
  }
  async function pushAll() {
    net.sent.clear(); net.metaSig = '';
    await pushImgs();
    const toks = {}; for (const s in S.tokens) S.tokens[s].forEach((t) => { toks[clean(t.id)] = body(t, s); net.sent.set(t.id, canon(t, s)); });
    await fput('/mesa/tokens', Object.keys(toks).length ? toks : null);
    net.metaSig = JSON.stringify([S.scene, S.maps, S.mons, S.hid]);
    await fput('/mesa/meta', { scene: S.scene, maps: S.maps, mons: S.mons, hid: S.hid, t: Date.now() });
  }
  async function needImg(key) {
    if (net.want.has(key) || IMGC.has(key)) return; net.want.add(key);
    try { const d = await (await fetch(base() + '/mesaImg/' + key + '.json')).json(); if (typeof d === 'string') { IMGC.set(key, d); render(); } } catch (e) {}
    net.want.delete(key);
  }
  function remoteDel(id) {
    for (const s in S.tokens) { const n = S.tokens[s].length; S.tokens[s] = S.tokens[s].filter((t) => clean(t.id) !== id); if (S.tokens[s].length !== n) { net.sent.delete(id); } }
    renderTk();
  }
  function applyTok(id, d) {
    if (!d || d._by === net.dev) return;
    if (drag && drag.id === id) return;
    const s = d.s, t = { id, x: d.x, y: d.y, z: d.z || 1, r: d.r || 0, f: !!d.f, u: d.u, e: d.e, c: d.c }, l = S.tokens[s] || (S.tokens[s] = []), i = l.findIndex((q) => q.id === id);
    if (i >= 0 && canon(l[i], s) !== net.sent.get(id)) return;
    if (i < 0) l.push(t); else l[i] = t;
    net.sent.set(id, canon(t, s));
  }
  let firstMeta = true;
  async function onNet() {
    if (net.role === 'gm') {
      if (net.first) { net.first = false; await pushAll(); return; }
    } else if (net.role === 'viewer') {
      const m = net.cache.meta;
      if (m) {
        S.maps = m.maps || []; S.mons = m.mons || DEF.map((x) => ({ ...x })); S.hid = m.hid || [];
        [...S.maps.map((x) => x.a), ...S.mons.map((x) => x.u)].forEach((k) => k && imgSrc(k));
        const f = firstMeta; firstMeta = false;
        if (m.scene && m.scene !== S.scene && M(m.scene)) { go(m.scene, !f); } else render();
      }
    }
    for (const id in net.cache.tokens || {}) applyTok(id, net.cache.tokens[id]);
    renderTk();
  }

  /* ---------------- desenho ---------------- */
  let v = { s: 1, x: 0, y: 0 };
  function apply() {
    stage.style.width = W * v.s + 'px'; stage.style.height = H * v.s + 'px'; stage.style.setProperty('--u', (W * v.s) / 100 + 'px');
    stage.style.transform = 'translate(' + v.x + 'px,' + v.y + 'px)';
  }
  function fit() {
    if (!alive()) return;
    const m = M(S.scene) || SC.town, ar = m.w / m.h, vw = vp.clientWidth, vh = vp.clientHeight;
    W = Math.min(vw, vh * ar); H = W / ar;
    v = { s: 1, x: (vw - W) / 2, y: (vh - H) / 2 }; apply();
  }
  let stage, vp, img;
  const alive = () => stage && stage.isConnected;
  function renderTk() {
    if (!alive()) return;
    const tk = $('#tp-tk'); tk.style.setProperty('--k', S.scene === 'town' ? 3.2 : 4.6);
    tk.innerHTML = (S.tokens[S.scene] || []).map((t) => {
      const src = t.u ? imgSrc(t.u) : '';
      return '<div class="tok' + (t.u ? ' mon' : '') + (t.id === sel ? ' sel' : '') + '" data-id="' + t.id + '" style="left:' + t.x * 100 + '%;top:' + t.y * 100 + '%;--z:' + (t.z || 1) + ';--r:' + (t.r || 0) + 'deg;--f:' + (t.f ? -1 : 1) + ';background:' + (t.c || 'none') + '">' + (t.u ? (src ? '<img src="' + esc(src) + '" alt="">' : '') : esc(t.e || '')) + '</div>';
    }).join('');
    ui();
  }
  function render() {
    if (!alive()) return;
    const src = sceneSrc(S.scene), ik = src.length + src.slice(-30);
    if (img.dataset.sc !== ik) { img.src = src; img.dataset.sc = ik; fit(); }
    $('#tp-hs').innerHTML = S.scene === 'town' && master ? Object.entries(HS).filter(([k]) => M(k)).map(([k, [n, x, y, w, h]]) => '<div class="hs" data-id="' + k + '" style="left:' + x / 10.67 + '%;top:' + y / 14.74 + '%;width:' + w / 10.67 + '%;height:' + h / 14.74 + '%"><b>' + n + '</b></div>').join('') : '';
    renderTk();
  }
  function ui() {
    if (!alive()) return;
    const m = M(S.scene) || SC.town;
    $('#tp-ttl').innerHTML = esc(m.t) + '<small>' + (S.scene === 'town' ? (master ? 'Toque em um local para entrar' : 'Acompanhando o mestre') : 'Arraste os tokens') + '</small>';
    $('#tp-back').style.display = S.scene === 'town' ? 'none' : ''; $('#tp-enter').style.display = S.scene === 'school_out' ? '' : 'none';
    const st = net.status === 'on' ? ' • ao vivo' : net.status === 'err' ? ' • sem conexão' : net.status === 'conn' ? ' • conectando…' : ' • local';
    $('#tp-badge').textContent = (master ? '🎲 Mestre' : OP.tableMode ? '🖥 Mesa' : '🎮 Jogador') + st;
    root.classList.toggle('nm', !master);
    document.querySelectorAll('#tp-bar button').forEach((b) => { b.disabled = !sel; });
    sideR();
  }
  const fade = () => { stage.classList.remove('in'); void stage.offsetWidth; stage.classList.add('in'); };
  function go(id, anim) {
    if (busy) return; if (!M(id)) id = 'town'; sel = null;
    if (S.scene === 'town' && HS[id] && anim) {
      const [, x, y, w, h] = HS[id], s = 3.2; busy = true;
      stage.style.transition = 'transform .75s cubic-bezier(.5,0,.8,.4)'; fit();
      stage.style.transform = 'translate(' + (vp.clientWidth / 2 - (x + w / 2) / 1067 * W * s) + 'px,' + (vp.clientHeight / 2 - (y + h / 2) / 1474 * H * s) + 'px) scale(' + s + ')';
      setTimeout(() => { stage.style.transition = ''; busy = false; S.scene = id; fit(); render(); fade(); push(); }, 780);
    } else { S.scene = id; fit(); render(); fade(); push(); }
  }

  /* ---------------- tokens ---------------- */
  const cl = (n) => Math.max(0.05, Math.min(0.95, n));
  function addTk(o) {
    const l = S.tokens[S.scene] || (S.tokens[S.scene] = []), id = Math.random().toString(36).slice(2, 8);
    l.push(Object.assign({ id }, o, { x: cl(0.5 + (Math.random() - 0.5) * 0.04), y: cl(0.5 + (Math.random() - 0.5) * 0.04) }));
    sel = id; renderTk(); push();
  }
  function bindGestures() {
    const P = new Map(); let down = null, moved = 0, pin = null, rc = null;
    const pt = (e) => ({ x: e.clientX - rc.left, y: e.clientY - rc.top });
    const clampS = (x) => Math.max(0.7, Math.min(8, x));
    vp.addEventListener('pointerdown', (e) => {
      if (busy) return; rc = vp.getBoundingClientRect();
      vp.setPointerCapture(e.pointerId); P.set(e.pointerId, pt(e));
      if (P.size === 2) { const [a, b] = [...P.values()], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; pin = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s: v.s, sx: (mx - v.x) / v.s, sy: (my - v.y) / v.s }; drag = null; moved = 99; return; }
      moved = 0; down = e.target; const tk = e.target.closest('.tok'); drag = tk && edit ? { id: tk.dataset.id } : {};
    });
    vp.addEventListener('pointermove', (e) => {
      const p = P.get(e.pointerId); if (!p || busy) return;
      const q = pt(e), dx = q.x - p.x, dy = q.y - p.y; p.x = q.x; p.y = q.y;
      if (P.size === 2 && pin) { const [a, b] = [...P.values()], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, s = clampS(pin.s * Math.hypot(a.x - b.x, a.y - b.y) / pin.d); v = { s, x: mx - pin.sx * s, y: my - pin.sy * s }; apply(); return; }
      if (!drag) return; moved += Math.abs(dx) + Math.abs(dy);
      if (drag.id) {
        drag.ax = (drag.ax || 0) + dx; drag.ay = (drag.ay || 0) + dy;
        const t = (S.tokens[S.scene] || []).find((k) => k.id === drag.id), el = document.querySelector('#tp .tok[data-id="' + drag.id + '"]');
        if (moved > 6 && t && el) { t.x = cl(t.x + drag.ax / v.s / W); t.y = cl(t.y + drag.ay / v.s / H); drag.ax = drag.ay = 0; el.style.left = t.x * 100 + '%'; el.style.top = t.y * 100 + '%'; push(); }
      } else { v.x += dx; v.y += dy; apply(); }
    });
    const up = (e) => {
      const n = P.size; P.delete(e.pointerId);
      if (n === 1 && moved < 8 && down && !busy) {
        const tk = down.closest('.tok'), hsE = down.closest('.hs'), wc = root.classList.contains('clean');
        if (wc) tui(1);
        if (tk && edit) { sel = tk.dataset.id; renderTk(); }
        else if (hsE && master) { go(hsE.dataset.id, true); }
        else if (sel) { sel = null; renderTk(); }
        else if (!wc) tui(0);
      }
      if (P.size < 2) pin = null; if (n === 1) { drag = null; down = null; }
      if (P.size === 1) { moved = 99; drag = {}; }
    };
    vp.addEventListener('pointerup', up); vp.addEventListener('pointercancel', up);
    vp.addEventListener('wheel', (e) => { e.preventDefault(); const r = vp.getBoundingClientRect(), s = clampS(v.s * (e.deltaY < 0 ? 1.12 : 0.89)), sx = (e.clientX - r.left - v.x) / v.s, sy = (e.clientY - r.top - v.y) / v.s; v = { s, x: e.clientX - r.left - sx * s, y: e.clientY - r.top - sy * s }; apply(); }, { passive: false });
  }

  /* ---------------- imagens: PNG sem fundo ---------------- */
  function cutBg(c) {
    const w = c.width, h2 = c.height, g = c.getContext('2d'), im = g.getImageData(0, 0, w, h2), d = im.data;
    for (let i = 3; i < d.length; i += 4) if (d[i] < 250) return;
    const mn = (p) => Math.min(d[p * 4], d[p * 4 + 1], d[p * 4 + 2]), seen = new Uint8Array(w * h2);
    function fl(seeds, T2, min) {
      const st = [], comp = [], q = (p) => { if (!seen[p] && mn(p) > T2) { seen[p] = 1; st.push(p); } };
      seeds.forEach(q);
      while (st.length) { const p = st.pop(), x = p % w, y = (p - x) / w; comp.push(p); if (x > 0) q(p - 1); if (x < w - 1) q(p + 1); if (y > 0) q(p - w); if (y < h2 - 1) q(p + w); }
      if (comp.length >= min) comp.forEach((p) => (d[p * 4 + 3] = 0));
    }
    const b = []; for (let x = 0; x < w; x++) b.push(x, (h2 - 1) * w + x); for (let y = 0; y < h2; y++) b.push(y * w, y * w + w - 1);
    fl(b, 214, 0);
    for (let p = 0; p < w * h2; p++) if (!seen[p] && mn(p) > 245) fl([p], 245, 60);
    for (let p = 0; p < w * h2; p++) {
      if (d[p * 4 + 3] === 0) continue; const x = p % w, y = (p - x) / w; let e = false;
      for (let oy = -1; oy <= 1 && !e; oy++) for (let ox = -1; ox <= 1; ox++) { const X = x + ox, Y = y + oy; if (X >= 0 && X < w && Y >= 0 && Y < h2 && d[(Y * w + X) * 4 + 3] === 0) { e = true; break; } }
      if (!e) continue; const a = Math.max(0.04, Math.min(1, (246 - mn(p)) / 32)), i = p * 4;
      for (let k = 0; k < 3; k++) d[i + k] = Math.max(0, Math.min(255, (d[i + k] - (1 - a) * 255) / a)); d[i + 3] = Math.round(a * 255);
    }
    g.putImageData(im, 0, 0);
  }
  function trim(c) {
    const w = c.width, h2 = c.height, d = c.getContext('2d').getImageData(0, 0, w, h2).data; let x0 = w, y0 = h2, x1 = -1, y1 = -1;
    for (let y = 0; y < h2; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 16) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) return c;
    const n = document.createElement('canvas'); n.width = x1 - x0 + 1; n.height = y1 - y0 + 1; n.getContext('2d').drawImage(c, x0, y0, n.width, n.height, 0, 0, n.width, n.height); return n;
  }
  async function onFile(f) {
    const sm = $('#tp-sm'); sm.textContent = 'Enviando…';
    try {
      const mp = upKind !== 'tok', bm = await createImageBitmap(f), k = Math.min(1, (mp ? 2000 : 700) / Math.max(bm.width, bm.height));
      const w = Math.max(1, Math.round(bm.width * k)), h2 = Math.max(1, Math.round(bm.height * k)), c = document.createElement('canvas'); c.width = w; c.height = h2;
      const g = c.getContext('2d'); if (mp) { g.fillStyle = '#000'; g.fillRect(0, 0, w, h2); } g.drawImage(bm, 0, 0, w, h2);
      let cv = c; if (!mp) { cutBg(c); cv = trim(c); }
      let data = cv.toDataURL(mp ? 'image/jpeg' : 'image/webp', mp ? 0.88 : 0.92); if (!mp && !data.startsWith('data:image/webp')) data = cv.toDataURL('image/png');
      const key = 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), nm = f.name.replace(/\.[^.]+$/, '').slice(0, 30) || 'Novo';
      await putImg(key, data);
      if (upKind.startsWith('rep:')) {
        const id = upKind.slice(4), cm = S.maps.find((m) => m.id === id && !m.ov);
        if (SC[id]) { S.maps = S.maps.filter((m) => !(m.ov && m.id === id)); S.maps.push({ id, t: '', a: key, w, h: h2, ov: true }); }
        else if (cm) { cm.a = key; cm.w = w; cm.h = h2; }
        img.dataset.sc = ''; fit(); render();
      } else if (mp) {
        if (upKind === 'boss') S.maps = S.maps.filter((m) => !m.boss);
        S.maps.push({ id: 'c' + Date.now().toString(36), t: upKind === 'boss' ? 'Boss fight' : nm, a: key, w, h: h2, boss: upKind === 'boss' });
      } else S.mons.push({ id: 'u' + Date.now().toString(36), n: nm, u: key });
      sm.textContent = ''; sideR(); push();
    } catch (x) { sm.textContent = 'Não consegui ler essa imagem (use PNG ou JPG).'; }
  }

  /* ---------------- menu lateral ---------------- */
  const side = (o) => $('#tp-side').classList.toggle('open', o === undefined ? !$('#tp-side').classList.contains('open') : !!o);
  const room = () => net.room;
  const bossRow = () => { const b = S.maps.find((m) => m.boss); return b ? '<div class="mrow"><button data-go="' + b.id + '">' + (b.id === S.scene ? '📍' : '👹') + '</button><input data-nm="' + b.id + '" value="' + esc(b.t) + '"><button data-rp="' + b.id + '">🖼</button><button data-dm="' + b.id + '">✕</button></div><p style="font-size:11px;opacity:.6">Os jogadores só veem quando você for até lá.</p>' : '<button data-up="boss">＋ Mapa do boss</button>'; };
  function sideR() {
    const sc = $('#tp-sc'); if (!sc || !master) return;
    const all = Object.keys(SC).filter((k) => !S.hid.includes(k)).map((k) => ({ id: k, t: SC[k].t, b: 1 })).concat(S.maps.filter((m) => !m.boss && !m.ov).map((m) => ({ id: m.id, t: m.t, c: 1 })));
    sc.innerHTML = '<button data-cl>✕ Fechar</button><h2>Tablet / jogadores</h2><button data-sh>🔗 Enviar link da mesa</button><h2>Mapas</h2>' +
      all.map((m) => '<div class="mrow"><button data-go="' + m.id + '">' + (m.id === S.scene ? '📍' : '🗺') + '</button>' + (m.c ? '<input data-nm="' + m.id + '" value="' + esc(m.t) + '">' : '<span>' + m.t + '</span>') + '<button data-rp="' + m.id + '">🖼</button>' + (S.maps.some((o) => o.ov && o.id === m.id) ? '<button data-ro="' + m.id + '">↺</button>' : '') + (m.id === 'town' ? '' : '<button data-dm="' + m.id + '">✕</button>') + '</div>').join('') +
      '<button data-up="map">＋ Adicionar mapa</button>' + (S.hid.length ? ' <button data-rh>↺ Mapas padrões</button>' : '') + '<h2>👹 Boss fight (oculto)</h2>' + bossRow() +
      '<h2>Monstros</h2><div class="mgrid">' + S.mons.map((m) => '<div class="mcard"><button class="mx" data-dmon="' + esc(m.id) + '" aria-label="Tirar da lista">✕</button><div class="mimg"><img src="' + esc(imgSrc(m.u)) + '" alt=""></div><input data-mn="' + esc(m.id) + '" value="' + esc(m.n) + '"><button class="madd" data-mon="' + esc(m.id) + '">＋ Colocar</button></div>').join('') +
      '<button class="mcard mnew" data-up="tok"><span>＋</span>Novo monstro</button></div>' + (S.mons.length ? '' : '<p>Nenhum monstro na lista.</p>') +
      '<button data-rs class="msm">↺ Restaurar padrões</button><p style="font-size:11px;opacity:.6">＋ Colocar põe no meio do mapa • ✕ tira da lista (tokens já postos continuam). Imagem com fundo branco vira silhueta sozinha.</p>';
  }
  async function linkShare() {
    const site = await OP.meta.get('siteUrl', ''), r = net.role === 'gm' ? net : { url: await OP.meta.get('liveUrl', ''), room: await OP.meta.get('liveRoom', '') };
    const sm = $('#tp-sm');
    if (!site || !r.url || !r.room) { sm.textContent = 'Ligue o "Ao vivo" e preencha o "Endereço do site do app" em Configurações (⚙) para gerar o link.'; return; }
    const link = site.replace(/#.*$/, '').replace(/\/?(index\.html)?$/, '/') + '#t=' + b64u(JSON.stringify({ u: r.url.replace(/\/+$/, ''), r: r.room }));
    try { if (navigator.share) { await navigator.share({ title: 'Mesa de RPG', url: link }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(link); sm.textContent = 'Link da mesa copiado!'; } catch (e) { sm.textContent = link; }
  }
  function sideClick(e) {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset; $('#tp-sm').textContent = '';
    if ('cl' in d) side(0); else if ('sh' in d) linkShare();
    else if (d.go) { go(d.go); side(0); }
    else if (d.dm) {
      const sc = SC[d.dm]; if (sc) { if (!S.hid.includes(d.dm)) S.hid.push(d.dm); S.maps = S.maps.filter((m) => !(m.ov && m.id === d.dm)); } else S.maps = S.maps.filter((m) => m.id !== d.dm);
      if (S.scene === d.dm || !M(S.scene)) go('town'); sideR(); push();
    }
    else if ('rh' in d) { S.hid = []; render(); sideR(); push(); }
    else if (d.mon) { const m = S.mons.find((x) => x.id === d.mon); if (m) { addTk({ u: m.u, z: 2.2 }); side(0); } }
    else if (d.dmon) { S.mons = S.mons.filter((x) => x.id !== d.dmon); sideR(); push(); }
    else if ('rs' in d) { DEF.forEach((m) => { if (!S.mons.some((x) => x.id === m.id)) S.mons.push({ ...m }); }); sideR(); push(); }
    else if (d.rp) { upKind = 'rep:' + d.rp; $('#tp-file').click(); }
    else if (d.ro) { S.maps = S.maps.filter((m) => !(m.ov && m.id === d.ro)); img.dataset.sc = ''; fit(); render(); sideR(); push(); }
    else if (d.up) { upKind = d.up; $('#tp-file').click(); }
  }

  /* modo limpo (esconde a interface depois de 5 s) */
  let ti = 0;
  const tui = (s) => { root.classList.toggle('clean', !s); if (s) arm(); };
  function arm() { clearTimeout(ti); ti = setTimeout(() => { if (root && !$('#tp-side').classList.contains('open')) tui(0); }, 5000); }

  /* ---------------- montagem da tela ---------------- */
  function build(host) {
    host.classList.add('tt'); document.body.classList.add('tt-on');
    host.innerHTML = '<div id="tp" class="' + (master ? '' : 'nm') + '"><div id="tp-vp"><div id="tp-stage"><img id="tp-img" alt=""><div id="tp-hs"></div><div id="tp-tk"></div></div></div>' +
      '<div class="top"><button id="tp-menu" class="mst">☰</button><button id="tp-back" class="mst">←</button><h1 id="tp-ttl"></h1><button id="tp-enter" class="mst">🚪 Entrar</button><span id="tp-badge"></span><button id="tp-share" class="mst">🔗</button><button id="tp-fs">⛶</button></div>' +
      '<div class="bot" id="tp-bar"></div><div id="tp-side" class="mst"><div id="tp-sc"></div><p id="tp-sm"></p></div><input type="file" accept="image/*" id="tp-file" hidden></div>';
    root = $('#tp'); vp = $('#tp-vp'); stage = $('#tp-stage'); img = $('#tp-img');
    // as ids do ref. usam #vp/#stage etc.; aqui têm prefixo tp-
    $('#tp-bar').innerHTML = '<button data-a="flip"><span>⇋</span>Virar</button><button data-a="rl"><span>↺</span>Girar</button><button data-a="rr"><span>↻</span>Girar</button><button id="tp-zm"><span>➖</span>Menor</button><button id="tp-zp"><span>➕</span>Maior</button><button id="tp-rm"><span>🗑</span>Remover</button>';
    $('#tp-bar').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || !sel) return;
      const k = (S.tokens[S.scene] || []).find((t) => t.id === sel);
      if (b.id === 'tp-rm') { S.tokens[S.scene] = S.tokens[S.scene].filter((t) => t.id !== sel); sel = null; renderTk(); push(); return; }
      if (!k) return;
      if (b.id === 'tp-zp' || b.id === 'tp-zm') k.z = Math.max(0.4, Math.min(6, (k.z || 1) * (b.id === 'tp-zp' ? 1.25 : 0.8)));
      else if (b.dataset.a === 'flip') k.f = !k.f;
      else if (b.dataset.a === 'rl') k.r = ((k.r || 0) - 15 + 360) % 360;
      else if (b.dataset.a === 'rr') k.r = ((k.r || 0) + 15) % 360;
      renderTk(); push();
    });
    $('#tp-back').onclick = () => go(S.scene === 'school_in' ? 'school_out' : 'town');
    $('#tp-enter').onclick = () => go('school_in');
    $('#tp-menu').onclick = () => side();
    $('#tp-share').onclick = () => { side(1); linkShare(); };
    $('#tp-fs').onclick = () => { document.body.classList.toggle('ttfull'); try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (e) {} setTimeout(fit, 150); };
    $('#tp-side').addEventListener('click', sideClick);
    $('#tp-side').addEventListener('change', (e) => { const t = e.target.dataset, s = e.target.value.slice(0, 40), m = t.nm ? S.maps.find((x) => x.id === t.nm) : S.mons.find((x) => x.id === t.mn); if (m) { if (t.nm) m.t = s; else m.n = s; push(); } });
    $('#tp-file').onchange = (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) onFile(f); };
    vp.addEventListener('pointerdown', () => side(0));
    addEventListener('pointerdown', arm, true);
    bindGestures();
    if (ro) ro.disconnect(); ro = new ResizeObserver(() => { if (!busy) fit(); }); ro.observe(vp);
    fit(); render(); fade(); arm();
  }
  OP.views.tabletop = {
    title: 'Tabletop', sub: 'Mesa de RPG',
    render(host) {
      loadAll().then(connect).then(() => { build(host); if (net.role === 'gm' && !net.first) pushAll(); });
    }
  };
  OP.tabletop = { connect, b64u, unb64u };
})();
