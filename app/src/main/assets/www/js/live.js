/* Sincronização ao vivo das fichas de jogador (Firebase Realtime Database via REST + SSE, sem SDK) */
(function () {
  const { uid } = OP;
  const DEV = uid();
  const ESTADO = ['pvAtual', 'sanAtual', 'peAtual', 'condicoes', 'notas', 'inventario'];
  const S = new Map(); // shareId -> { es, cache, hashE, hashS, ready, st, tm }
  const root = (u) => String(u || '').trim().replace(/\/+$/, '');
  const node = (f) => root(f.live.url) + '/salas/' + f.live.room + '/' + f.shareId;
  const hsh = (o) => { const t = JSON.stringify(o); let x = 5381; for (let i = 0; i < t.length; i++) x = ((x << 5) + x + t.charCodeAt(i)) | 0; return x; };
  const estadoOf = (f) => { const o = {}; ESTADO.forEach((k) => { o[k] = f[k] === undefined ? null : f[k]; }); return o; };
  const estruturaOf = (f) => { const d = JSON.parse(JSON.stringify(f)); delete d.imagem; ESTADO.concat(['id', 'live', 'enviadoSig', 'enviadoEm', 'estadoT']).forEach((k) => delete d[k]); return d; };
  const st = (sid) => { if (!S.has(sid)) S.set(sid, { cache: {}, hashE: null, hashS: null, ready: false, status: 'off' }); return S.get(sid); };
  const byShare = (sid) => OP.data.npcs.find((n) => n.shareId === sid);

  function setStatus(sid, status) {
    st(sid).status = status;
    const t = status === 'on' ? '● ao vivo' : status === 'err' ? '○ sem conexão' : '○ conectando…';
    document.querySelectorAll('[data-live="' + sid + '"]').forEach((e) => { e.textContent = t; e.className = 'livedot ' + status; });
  }
  const label = (f) => (f && f.live && f.shareId ? (st(f.shareId).status === 'on' ? '● ao vivo' : st(f.shareId).status === 'err' ? '○ sem conexão' : '○ conectando…') : '');

  async function put(url, data) {
    const r = await fetch(url + '.json', { method: 'PUT', body: JSON.stringify(data) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
  }

  async function push(f) {
    if (!f || !f.live || !f.shareId) return;
    const s = st(f.shareId), base = node(f);
    if (f.live.role === 'player' && !s.gotStruct) return;
    try {
      const E = estadoOf(f), he = hsh(E);
      if (he !== s.hashE) { f.estadoT = Date.now(); await put(base + '/estado', Object.assign({}, E, { _by: DEV, t: f.estadoT })); s.hashE = he; await OP.db.put('npcs', f); }
      if (f.live.role === 'gm') {
        const T = estruturaOf(f), hs = hsh(T);
        if (hs !== s.hashS) { await put(base + '/estrutura', Object.assign({}, T, { _by: DEV, t: Date.now() })); s.hashS = hs; }
      }
      if (s.status === 'err') setStatus(f.shareId, 'on');
    } catch (e) { setStatus(f.shareId, 'err'); clearTimeout(s.retry); s.retry = setTimeout(() => push(byShare(f.shareId)), 5000); }
  }
  function schedule(f) {
    if (!f || !f.live || !f.shareId) return;
    const s = st(f.shareId); clearTimeout(s.tm);
    s.tm = setTimeout(() => push(byShare(f.shareId) || f), 500);
  }

  function setAt(cache, path, data) {
    const seg = path.split('/').filter(Boolean);
    if (!seg.length) return data == null ? {} : data;
    let o = cache;
    for (let i = 0; i < seg.length - 1; i++) { if (typeof o[seg[i]] !== 'object' || o[seg[i]] === null) o[seg[i]] = {}; o = o[seg[i]]; }
    if (data == null) delete o[seg[seg.length - 1]]; else o[seg[seg.length - 1]] = data;
    return cache;
  }

  function repaint(f) {
    const cur = OP.ficha && OP.ficha.current;
    if (cur && cur.id === f.id) cur.paint();
    if (OP.views.players && OP.views.players.redraw) OP.views.players.redraw();
  }

  async function applyEstado(f, e) {
    const s = st(f.shareId);
    const before = hsh(estadoOf(f));
    ESTADO.forEach((k) => {
      let v = e[k];
      if (k === 'condicoes' || k === 'inventario') v = Array.isArray(v) ? v : v && typeof v === 'object' ? Object.values(v) : [];
      if (k === 'notas') v = v || '';
      if (v !== undefined && v !== null) f[k] = v;
    });
    f.estadoT = e.t || Date.now();
    s.hashE = hsh(estadoOf(f));
    if (s.hashE !== before) { await OP.db.put('npcs', f); repaint(f); }
  }
  async function applyEstrutura(f, e) {
    const s = st(f.shareId);
    if (e.t && e.t === s.struT) return;
    const antes = JSON.parse(JSON.stringify(f));
    const inc = Object.assign({}, e); delete inc._by; delete inc.t;
    Object.keys(inc).forEach((k) => { if (!ESTADO.includes(k) && k !== 'live' && k !== 'id') f[k] = inc[k]; });
    f.jogador = true;
    OP.fx.normalize(f, 'npcs');
    f.pvAtual = Math.min(f.pvAtual, f.pvMax); f.sanAtual = Math.min(f.sanAtual, f.sanMax); f.peAtual = Math.min(f.peAtual, f.peMax);
    s.struT = e.t; s.gotStruct = true;
    if (s.onStruct) { const cb = s.onStruct; s.onStruct = null; cb(f); }
    s.hashE = hsh(estadoOf(f));
    await OP.db.put('npcs', f);
    const dif = OP.share.diff(antes, f);
    if (dif.length) OP.toast('O mestre atualizou sua ficha: ' + dif.slice(0, 3).join(' · '), 5000);
    repaint(f);
  }

  async function onCache(sid) {
    const f = byShare(sid); if (!f || !f.live) return;
    const s = st(sid), c = s.cache || {};
    const mine = (n) => n && n._by === DEV;
    if (!s.ready) {
      s.ready = true;
      if (f.live.role === 'gm') { s.hashE = null; s.hashS = null; }
      if (c.estado && c.estado.t > (f.estadoT || 0)) await applyEstado(f, c.estado);
      else s.hashE = null; // local mais novo ou nuvem vazia: empurra
      if (f.live.role === 'player' && c.estrutura) await applyEstrutura(f, c.estrutura);
      await push(f);
      return;
    }
    if (c.estado && !mine(c.estado) && c.estado.t !== f.estadoT) await applyEstado(f, c.estado);
    if (f.live.role === 'player' && c.estrutura && !mine(c.estrutura)) await applyEstrutura(f, c.estrutura);
  }

  function connect(f) {
    if (!f || !f.live || !f.shareId || !f.live.url || !f.live.room) return;
    const s = st(f.shareId);
    if (s.es) { try { s.es.close(); } catch (e) {} }
    s.cache = {}; s.ready = false; setStatus(f.shareId, 'conn');
    let es;
    try { es = new EventSource(node(f) + '.json'); } catch (e) { setStatus(f.shareId, 'err'); return; }
    s.es = es;
    es.onopen = () => setStatus(f.shareId, 'on');
    es.onerror = () => { setStatus(f.shareId, 'err'); if (es.readyState === 2) { clearTimeout(s.rc); s.rc = setTimeout(() => connect(byShare(f.shareId)), 4000); } };
    const handle = (type) => (ev) => {
      let m; try { m = JSON.parse(ev.data); } catch (e) { return; }
      if (!m) return;
      if (type === 'put') s.cache = setAt(s.cache, m.path, m.data);
      else if (m.data) Object.keys(m.data).forEach((k) => { s.cache = setAt(s.cache, (m.path.replace(/\/$/, '') + '/' + k), m.data[k]); });
      setStatus(f.shareId, 'on');
      onCache(f.shareId);
    };
    es.addEventListener('put', handle('put'));
    es.addEventListener('patch', handle('patch'));
    es.addEventListener('cancel', () => setStatus(f.shareId, 'err'));
  }
  function disconnect(f) { const s = S.get(f.shareId); if (s && s.es) { s.es.close(); s.es = null; } }

  /* mestre: liga a sincronização para uma ficha de jogador */
  async function config() { return { url: await OP.meta.get('liveUrl', ''), room: await OP.meta.get('liveRoom', '') }; }
  async function attach(f) {
    const c = await config();
    if (!c.url || !c.room) return false;
    if (!f.shareId) f.shareId = uid();
    f.live = { url: root(c.url), room: c.room, role: 'gm' };
    await OP.save('npcs', f);
    connect(f);
    return true;
  }
  async function enable(url) {
    url = root(url);
    if (!/^(https:\/\/.+|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)$/.test(url)) throw new Error('o endereço precisa começar com https://');
    const r = await fetch(url + '/_ping.json', { method: 'PUT', body: JSON.stringify({ t: Date.now() }) });
    if (!r.ok) throw new Error(r.status === 401 || r.status === 403 ? 'sem permissão: ajuste as regras do banco para leitura e escrita' : 'não consegui conectar (HTTP ' + r.status + ')');
    await OP.meta.set('liveUrl', url);
    let room = await OP.meta.get('liveRoom', '');
    if (!room) { room = 'm' + uid().replace(/[^a-z0-9]/gi, '').slice(0, 14); await OP.meta.set('liveRoom', room); }
    let n = 0;
    for (const f of OP.data.npcs.filter((x) => x.jogador)) { if (await attach(f)) n++; }
    return n;
  }
  async function disable() {
    await OP.meta.set('liveUrl', '');
    for (const f of OP.data.npcs.filter((x) => x.jogador && x.live && x.live.role === 'gm')) { disconnect(f); delete f.live; await OP.db.put('npcs', f); }
  }
  const b64u = (t) => btoa(unescape(encodeURIComponent(t))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unb64u = (t) => decodeURIComponent(escape(atob(t.replace(/-/g, '+').replace(/_/g, '/'))));
  async function joinLink(f) {
    const site = await OP.meta.get('siteUrl', '');
    if (!site || !f.live) return '';
    return site.replace(/#.*$/, '').replace(/\/?(index\.html)?$/, '/') + '#m=' + b64u(JSON.stringify({ u: f.live.url, r: f.live.room, s: f.shareId }));
  }
  /* jogador: entra pela ficha direto da nuvem (link) */
  function join(code) {
    const d = JSON.parse(unb64u(code));
    if (!d.u || !d.r || !d.s) throw new Error('link incompleto');
    return new Promise(async (res, rej) => {
      let f = byShare(d.s);
      if (!f) {
        f = OP.fx.normalize({ id: uid(), shareId: d.s, jogador: true, nome: 'Carregando…', attrs: {}, skills: {}, live: { url: root(d.u), room: d.r, role: 'player' } }, 'npcs');
        await OP.save('npcs', f);
      }
      const s = st(d.s);
      if (s.gotStruct) return res(f);
      s.onStruct = (x) => { clearTimeout(tm); res(x); };
      const tm = setTimeout(() => { s.onStruct = null; rej(new Error('não achei essa ficha na sala — peça um link novo ao mestre')); }, 9000);
      connect(f);
    });
  }
  function start() { OP.data.npcs.filter((x) => x.jogador && x.live).forEach(connect); }

  /* hook: toda gravação de ficha de jogador agenda um envio */
  const orig = OP.save;
  OP.save = async function (store, obj) { const r = await orig(store, obj); if (store === 'npcs' && obj.jogador && obj.live) schedule(obj); return r; };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) OP.data.npcs.filter((x) => x.jogador && x.live).forEach((f) => { const s = S.get(f.shareId); if (!s || !s.es || s.es.readyState === 2) connect(f); }); });

  OP.live = { join, joinLink, connect, disconnect, attach, enable, disable, start, label, config, status: (f) => (f && f.shareId && S.get(f.shareId) ? S.get(f.shareId).status : 'off') };
})();
