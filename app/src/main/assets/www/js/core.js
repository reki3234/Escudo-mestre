/* Núcleo: DOM helper, banco (IndexedDB), folhas (sheets), dados, utilidades */
(function () {
  const OP = (window.OP = window.OP || {});
  OP.views = {};
  OP.native = window.NativeBridge || null;

  /* ---------- DOM ---------- */
  function add(el, kids) {
    for (const c of kids) {
      if (c == null || c === false) continue;
      if (Array.isArray(c)) add(el, c);
      else el.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
    }
  }
  const h = (OP.h = function (tag, attrs, ...kids) {
    if (attrs && (attrs.nodeType || typeof attrs === 'string' || Array.isArray(attrs))) {
      kids.unshift(attrs);
      attrs = null;
    }
    const el = document.createElement(tag);
    if (attrs)
      for (const k in attrs) {
        const v = attrs[k];
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'style' && typeof v === 'object') { for (const sk in v) { if (sk.startsWith('--')) el.style.setProperty(sk, v[sk]); else el.style[sk] = v[sk]; } }
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'value' || k === 'checked' || k === 'selected' || k === 'disabled') el[k] = v;
        else if (v === true) el.setAttribute(k, '');
        else el.setAttribute(k, v);
      }
    add(el, kids);
    return el;
  });
  OP.$ = (s, r) => (r || document).querySelector(s);
  OP.uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  OP.clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  OP.num = (v, d = 0) => {
    const n = parseFloat(String(v).replace(',', '.'));
    return isNaN(n) ? d : n;
  };
  OP.pick = (a) => a[Math.floor(Math.random() * a.length)];
  OP.rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  OP.shuffle = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  OP.norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  /* ícones (traço) */
  const ICONS = {
    skull: '<path d="M12 3a7 7 0 0 0-7 7c0 2.4 1.2 4.4 3 5.7V19h2v-2h4v2h2v-3.7c1.8-1.3 3-3.3 3-5.7a7 7 0 0 0-7-7z"/><circle cx="9" cy="11" r="1.4"/><circle cx="15" cy="11" r="1.4"/>',
    book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4z"/><path d="M8 17h11M12 7.2l1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2L8.8 9.5 11 9.2z"/>',
    sound: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
    map: '<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
    team: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5"/><circle cx="17.5" cy="9" r="2.6"/><path d="M18 14.6c2.4.3 4 1.8 4 4.4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    aim: '<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/><circle cx="12" cy="12" r=".8"/>',
    d20: '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 7l4.5 8h-9zM12 2v5M3 7l4.5 8M21 7l-4.5 8M7.5 15L12 22M16.5 15L12 22"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>'
  };
  OP.icon = (n, cls) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('fill', 'none');
    s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', '1.7');
    s.setAttribute('stroke-linecap', 'round');
    s.setAttribute('stroke-linejoin', 'round');
    if (cls) s.setAttribute('class', cls);
    s.innerHTML = ICONS[n] || '';
    return s;
  };

  /* ---------- banco ---------- */
  const STORES = ['creatures', 'rituals', 'npcs', 'weapons', 'tracks', 'blobs', 'meta'];
  let dbp = null;
  function open() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      const r = indexedDB.open('escudo-mestre', 1);
      r.onupgradeneeded = () => {
        const d = r.result;
        STORES.forEach((s) => {
          if (!d.objectStoreNames.contains(s)) d.createObjectStore(s, { keyPath: s === 'meta' ? 'key' : 'id' });
        });
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    return dbp;
  }
  function tx(store, mode, fn) {
    return open().then(
      (d) =>
        new Promise((res, rej) => {
          const t = d.transaction(store, mode);
          const s = t.objectStore(store);
          let out;
          const rq = fn(s);
          if (rq && 'onsuccess' in rq) rq.onsuccess = () => (out = rq.result);
          t.oncomplete = () => res(out);
          t.onerror = () => rej(t.error);
          t.onabort = () => rej(t.error);
        })
    );
  }
  OP.db = {
    all: (s) => tx(s, 'readonly', (o) => o.getAll()),
    get: (s, id) => tx(s, 'readonly', (o) => o.get(id)),
    put: (s, v) => tx(s, 'readwrite', (o) => o.put(v)),
    del: (s, id) => tx(s, 'readwrite', (o) => o.delete(id)),
    clear: (s) => tx(s, 'readwrite', (o) => o.clear()),
    putMany: (s, arr) =>
      tx(s, 'readwrite', (o) => {
        arr.forEach((v) => o.put(v));
      })
  };
  /* cópia em memória para renderizar rápido */
  OP.data = { creatures: [], rituals: [], npcs: [], weapons: [], tracks: [] };
  OP.loadAll = async function () {
    for (const k of Object.keys(OP.data)) OP.data[k] = await OP.db.all(k);
  };
  OP.save = async function (store, obj) {
    const arr = OP.data[store];
    const i = arr.findIndex((x) => x.id === obj.id);
    if (i >= 0) arr[i] = obj;
    else arr.push(obj);
    await OP.db.put(store, obj);
    return obj;
  };
  OP.remove = async function (store, id) {
    OP.data[store] = OP.data[store].filter((x) => x.id !== id);
    await OP.db.del(store, id);
  };
  OP.meta = {
    get: async (k, d) => {
      const r = await OP.db.get('meta', k);
      return r ? r.value : d;
    },
    set: (k, v) => OP.db.put('meta', { key: k, value: v })
  };

  /* ---------- toast / confirmação ---------- */
  OP.toast = (msg, ms = 2200) => {
    const t = h('div', { class: 'toast' }, msg);
    OP.$('#toasts').appendChild(t);
    setTimeout(() => {
      t.classList.add('out');
      setTimeout(() => t.remove(), 320);
    }, ms);
  };
  OP.confirm = (msg, ok = 'Excluir', danger = true) =>
    new Promise((res) => {
      const done = (v) => {
        d.remove();
        res(v);
      };
      const d = h(
        'div',
        { class: 'dlg', onclick: (e) => e.target === d && done(false) },
        h(
          'div',
          { class: 'box' },
          h('p', null, msg),
          h(
            'div',
            { class: 'row' },
            h('button', { class: 'btn', onclick: () => done(false) }, 'Cancelar'),
            h('button', { class: 'btn ' + (danger ? 'danger' : 'primary'), onclick: () => done(true) }, ok)
          )
        )
      );
      document.body.appendChild(d);
    });

  /* diálogo com campos numéricos: fields=[{label,value}] -> cb([valores]) */
  OP.numDialog = (title, fields, cb) => {
    const ins = fields.map((f) => h('input', { type: 'number', inputmode: 'numeric', value: f.value, style: { textAlign: 'center', fontFamily: 'var(--mono)', fontSize: '20px' } }));
    const done = (ok) => { if (ok) cb(ins.map((i) => OP.num(i.value))); d.remove(); };
    const d = h('div', { class: 'dlg', onclick: (e) => e.target === d && done(false) },
      h('div', { class: 'box' }, h('p', { style: { fontFamily: 'var(--serif)', fontWeight: 700 } }, title),
        h('div', { class: 'grid2', style: { marginBottom: '14px' } }, fields.map((f, i) => OP.field(f.label, ins[i]))),
        h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => done(false) }, 'Cancelar'), h('button', { class: 'btn primary', onclick: () => done(true) }, 'Aplicar'))));
    document.body.appendChild(d);
    setTimeout(() => ins[0].select(), 50);
  };

  /* ---------- sheets ---------- */
  const stack = [];
  OP.sheet = function (opts) {
    const closeBtn = h('button', { class: 'icon-btn', 'aria-label': 'Fechar', onclick: () => api.close() }, '✕');
    const titleEl = h('h2', null, opts.title || '');
    const bodyEl = h('div', { class: 'panel-body' }, opts.body);
    const panel = h(
      'div',
      { class: 'panel' },
      h('div', { class: 'panel-head' }, titleEl, opts.headExtra || null, closeBtn),
      bodyEl,
      opts.foot ? h('div', { class: 'panel-foot' }, opts.foot) : null
    );
    const ov = h('div', { class: 'sheet' + (opts.full ? ' full' : ''), onclick: (e) => e.target === ov && api.close() }, panel);
    const api = {
      el: ov,
      body: bodyEl,
      setTitle: (t) => (titleEl.textContent = t),
      setBody(n) {
        bodyEl.replaceChildren(n);
      },
      close(force) {
        const i = stack.indexOf(api);
        if (i < 0) return;
        if (!force && opts.beforeClose && opts.beforeClose() === false) return;
        stack.splice(i, 1);
        ov.classList.add('out');
        setTimeout(() => ov.remove(), 190);
        if (opts.onClose) opts.onClose();
      }
    };
    stack.push(api);
    OP.$('#sheets').appendChild(ov);
    return api;
  };
  window.__back = function () {
    if (stack.length) {
      stack[stack.length - 1].close();
      return true;
    }
    return false;
  };
  document.addEventListener('keydown', (e) => e.key === 'Escape' && window.__back());

  /* ---------- formulário ---------- */
  OP.field = (label, input, cls) => h('label', { class: 'field ' + (cls || '') }, h('span', { class: 'lbl' }, label), input);
  OP.sel = (opts, val) => {
    const s = h('select');
    opts.forEach((o) => {
      const [v, l] = Array.isArray(o) ? o : [o, o];
      s.appendChild(h('option', { value: v }, l));
    });
    s.value = val == null ? '' : val;
    if (s.selectedIndex < 0) s.selectedIndex = 0;
    return s;
  };
  let comboN = 0;
  OP.combo = (opts, val, ph) => {
    const id = 'dl' + ++comboN;
    const i = h('input', { value: val || '', list: id, placeholder: ph || '', autocomplete: 'off' });
    const dl = h('datalist', { id });
    opts.forEach((o) => dl.appendChild(h('option', { value: o })));
    const w = h('span', null, i, dl);
    w.get = () => i.value;
    w.input = i;
    return w;
  };
  OP.numIn = (v, extra) => h('input', Object.assign({ type: 'number', inputmode: 'numeric', value: v == null ? '' : v }, extra || {}));
  OP.listEditor = function (items, makeRow, addLabel) {
    const wrap = h('div');
    const rows = [];
    const addRow = (d) => {
      const r = makeRow(d || {});
      rows.push(r);
      const rm = h('button', { class: 'rm', type: 'button', 'aria-label': 'Remover' }, '✕');
      rm.onclick = () => {
        rows.splice(rows.indexOf(r), 1);
        r.el.remove();
      };
      r.el.appendChild(rm);
      list.appendChild(r.el);
    };
    const list = h('div');
    (items || []).forEach(addRow);
    wrap.append(list, h('button', { class: 'btn small ghost', type: 'button', style: { marginTop: '8px' }, onclick: () => addRow() }, '＋ ' + addLabel));
    return { el: wrap, get: () => rows.map((r) => r.get()) };
  };

  /* imagem -> dataURL reduzido */
  OP.imgToData = (file, max = 720) =>
    new Promise((res, rej) => {
      const url = URL.createObjectURL(file);
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, max / Math.max(im.width, im.height));
        const c = document.createElement('canvas');
        c.width = Math.round(im.width * k);
        c.height = Math.round(im.height * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        let d = c.toDataURL('image/webp', 0.82);
        if (!d.startsWith('data:image/webp')) d = c.toDataURL('image/jpeg', 0.85);
        res(d);
      };
      im.onerror = () => rej(new Error('imagem inválida'));
      im.src = url;
    });
  OP.pickFiles = (accept, multiple) =>
    new Promise((res) => {
      const i = h('input', { type: 'file', accept, multiple: multiple || null, style: { display: 'none' } });
      i.onchange = () => {
        res(Array.from(i.files || []));
        i.remove();
      };
      document.body.appendChild(i);
      i.click();
    });

  /* ---------- dados ---------- */
  const dice = (OP.dice = {
    parse(expr) {
      expr = String(expr || '').toLowerCase().replace(/,/g, '.').replace(/\s+/g, '').replace(/−/g, '-');
      const re = /([+-]?)(\d*d\d+|\d+)/g;
      let m,
        pos = 0;
      const terms = [];
      while ((m = re.exec(expr))) {
        if (m.index !== pos) return null;
        pos = re.lastIndex;
        const sign = m[1] === '-' ? -1 : 1;
        if (m[2].includes('d')) {
          let [n, f] = m[2].split('d');
          n = n === '' ? 1 : +n;
          f = +f;
          if (n < 1 || n > 100 || f < 2 || f > 1000) return null;
          terms.push({ sign, n, f });
        } else terms.push({ sign, c: +m[2] });
      }
      return pos === expr.length && terms.length ? terms : null;
    },
    /* mult: multiplica só os dados (crítico) */
    roll(expr, mult = 1) {
      const t = dice.parse(expr);
      if (!t) return null;
      let total = 0;
      const det = [];
      for (const x of t) {
        if (x.c !== undefined) {
          total += x.sign * x.c;
          det.push((x.sign < 0 ? '−' : '+') + x.c);
        } else {
          const rs = [];
          for (let i = 0; i < x.n * mult; i++) rs.push(1 + Math.floor(Math.random() * x.f));
          total += x.sign * rs.reduce((a, b) => a + b, 0);
          det.push((x.sign < 0 ? '−' : '') + x.n * mult + 'd' + x.f + ' [' + rs.join(',') + ']');
        }
      }
      return { expr, total, detail: det.join(' ').replace(/^\+/, '') };
    },
    d20(bonus = 0, margin = 20) {
      const die = 1 + Math.floor(Math.random() * 20);
      return { die, bonus, total: die + bonus, crit: margin > 0 && die >= margin, fail: die === 1 };
    },
    /* teste de atributo estilo Ordem: N d20, pega o maior (0 => 2 dados, pega o menor) */
    test(attr, bonus = 0, margin = 20) {
      const n = attr > 0 ? attr : 2;
      const rs = [];
      for (let i = 0; i < n; i++) rs.push(1 + Math.floor(Math.random() * 20));
      const die = attr > 0 ? Math.max(...rs) : Math.min(...rs);
      return { rs, die, total: die + bonus, crit: die >= margin, fail: die === 1 };
    }
  });
  OP.rollLog = [];
  OP.showRoll = function (title, big, detail, cls, tag) {
    OP.rollLog.unshift({ t: title, v: big, d: detail });
    OP.rollLog.length = Math.min(OP.rollLog.length, 40);
    const old = OP.$('#rollpop');
    if (old) old.remove();
    const p = h(
      'div',
      { id: 'rollpop', class: 'rollpop ' + (cls || ''), onclick: () => p.remove() },
      h('small', null, title),
      h('div', { class: 'n' }, big),
      detail ? h('div', { class: 'd' }, detail) : null,
      tag ? h('div', { class: 'tag' }, tag) : null
    );
    document.body.appendChild(p);
    clearTimeout(OP._rp);
    OP._rp = setTimeout(() => p.remove(), 6000);
    if (navigator.vibrate) navigator.vibrate(cls === 'crit' ? [30, 40, 60] : 20);
  };
  OP.rollExpr = (title, expr, mult) => {
    const r = dice.roll(expr, mult || 1);
    if (!r) return OP.toast('Expressão de dados inválida: ' + expr);
    OP.showRoll(title + (mult > 1 ? ' (crítico ×' + mult + ')' : ''), r.total, r.expr + ' → ' + r.detail, mult > 1 ? 'crit' : '');
    return r;
  };
  OP.parseCrit = (s) => {
    const m = String(s || '').match(/(\d+)\s*\/?\s*x?\s*(\d+)?/i);
    return m ? { margin: +m[1], mult: +(m[2] || 2) } : { margin: 20, mult: 2 };
  };
  OP.attackRoll = (title, bonus, margin) => {
    const r = dice.d20(bonus, margin);
    OP.showRoll(
      title,
      r.total,
      'd20 [' + r.die + ']' + (bonus ? (bonus > 0 ? ' +' : ' −') + Math.abs(bonus) : ''),
      r.crit ? 'crit' : r.fail ? 'fail' : '',
      r.crit ? 'CRÍTICO!' : r.fail ? 'FALHA' : ''
    );
    return r;
  };

  /* ---------- PV tracker (criaturas e NPCs) ---------- */
  OP.pvTracker = function (obj, store, label) {
    const num = h('span');
    const bar = h('i');
    const barw = h('div', { class: 'bar' }, bar);
    let t;
    const upd = () => {
      const max = Math.max(0, +obj.pvMax || 0);
      obj.pvAtual = OP.clamp(+obj.pvAtual || 0, 0, max);
      num.replaceChildren(String(obj.pvAtual), h('span', null, ' / ' + max));
      const p = max ? (obj.pvAtual / max) * 100 : 0;
      bar.style.width = p + '%';
      barw.classList.toggle('low', p <= 25);
    };
    const step = (n) => {
      obj.pvAtual = (+obj.pvAtual || 0) + n;
      upd();
      clearTimeout(t);
      t = setTimeout(() => OP.save(store, obj), 250);
    };
    const mk = (n) => h('button', { class: n < 0 ? 'neg' : 'pos', onclick: () => step(n) }, (n > 0 ? '+' : '−') + Math.abs(n));
    upd();
    return h(
      'div',
      { class: 'pv-track' },
      h('div', { class: 'top' }, h('small', null, label || 'PONTOS DE VIDA'), h('div', { class: 'num' }, num)),
      barw,
      h('div', { class: 'pv-btns' }, mk(-10), mk(-5), mk(-1), mk(1), mk(5), mk(10)),
      h(
        'div',
        { class: 'row', style: { marginTop: '8px' } },
        h('button', { class: 'btn small ghost', onclick: () => ((obj.pvAtual = 0), step(0)) }, 'Zerar'),
        h('button', { class: 'btn small ghost', onclick: () => ((obj.pvAtual = obj.pvMax), step(0)) }, 'Restaurar tudo')
      )
    );
  };

  OP.elCls = (el) =>
    'el-' + ({ Sangue: 'sangue', Morte: 'morte', Conhecimento: 'conhecimento', Energia: 'energia', Medo: 'medo' }[el] || 'nenhum');
  OP.ELEMENTS = ['Sangue', 'Morte', 'Conhecimento', 'Energia', 'Medo'];

  OP.empty = (icon, title, text) => h('div', { class: 'empty' }, OP.icon(icon), h('b', null, title), text);
  OP.searchBar = (ph, val, on) => {
    const i = h('input', { type: 'search', placeholder: ph, value: val || '', autocomplete: 'off' });
    i.oninput = () => on(i.value);
    return h('div', { class: 'search' }, OP.icon('search'), i);
  };
  OP.chips = (items, cur, on, dot) => {
    const w = h('div', { class: 'chips' });
    items.forEach((it) => {
      const [v, l] = Array.isArray(it) ? it : [it, it];
      const b = h('button', { class: 'chip' + (cur === v ? ' on' : '') + (dot && v ? ' dot ' + OP.elCls(v) : '') }, l);
      b.onclick = () => {
        w.querySelectorAll('.chip').forEach((c) => c.classList.remove('on'));
        b.classList.add('on');
        on(v);
      };
      w.appendChild(b);
    });
    return w;
  };
  OP.download = (name, text) => {
    if (OP.native && OP.native.saveText) {
      try {
        const ok = OP.native.saveText(name, text);
        OP.toast(ok ? 'Salvo em Downloads: ' + name : 'Não consegui salvar o arquivo');
        return;
      } catch (e) {}
    }
    const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: name });
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 500);
  };
})();
