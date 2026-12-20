/* Soundboard — faixas guardadas no aparelho (IndexedDB), tocam em segundo plano via serviço nativo */
(function () {
  const { h, uid } = OP;
  const CATS = ['Ambiente', 'Tensão', 'Combate', 'Terror', 'Perseguição', 'Calmaria', 'Efeito', 'Música', 'Geral'];
  const CORES = ['#d2303b', '#e6b83e', '#b25cff', '#4fb3a6', '#5b8def', '#e2873a', '#9aa0ab', '#e86aa6'];
  const EMOJIS = ['🎵', '🌫️', '🩸', '👁️', '🕯️', '🔪', '🏃', '🌧️', '🚪', '💀', '⚡', '🔔', '🐺', '📻', '🌙', '🔥'];
  const st = { cat: '', q: '' };
  const cfg = { exclusive: false, master: 0.9 };

  /* ---------- motor de áudio ---------- */
  const playing = new Map(); // id -> {el,url,track,timer}
  const listeners = new Set();
  const emit = () => {
    listeners.forEach((f) => f());
    const n = playing.size;
    const names = [...playing.values()].map((p) => p.track.nome);
    if (OP.native && OP.native.audioState) {
      try { OP.native.audioState(n > 0, names.join(' + ')); } catch (e) {}
    }
    if ('mediaSession' in navigator) {
      try {
        if (n) {
          navigator.mediaSession.metadata = new MediaMetadata({ title: names[0] + (n > 1 ? ' +' + (n - 1) : ''), artist: 'Escudo do Mestre' });
          navigator.mediaSession.playbackState = 'playing';
        } else navigator.mediaSession.playbackState = 'none';
      } catch (e) {}
    }
  };
  const vol = (p) => OP.clamp((p.track.volume ?? 1) * cfg.master * (p.fade ?? 1), 0, 1);
  const applyVol = (p) => { try { p.el.volume = vol(p); } catch (e) {} };

  function ramp(p, to, secs, done) {
    clearInterval(p.timer);
    const from = p.fade ?? 1;
    if (secs <= 0) { p.fade = to; applyVol(p); done && done(); return; }
    const t0 = performance.now();
    p.timer = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / (secs * 1000));
      p.fade = from + (to - from) * k;
      applyVol(p);
      if (k >= 1) { clearInterval(p.timer); done && done(); }
    }, 40);
  }
  function cleanup(id) {
    const p = playing.get(id);
    if (!p) return;
    clearInterval(p.timer);
    try { p.el.pause(); p.el.removeAttribute('src'); p.el.load(); } catch (e) {}
    URL.revokeObjectURL(p.url);
    playing.delete(id);
    emit();
  }
  const audio = (OP.audio = {
    isPlaying: (id) => playing.has(id),
    count: () => playing.size,
    on: (f) => { listeners.add(f); return () => listeners.delete(f); },
    progress: (id) => { const p = playing.get(id); return p && p.el.duration ? p.el.currentTime / p.el.duration : 0; },
    names: () => [...playing.values()].map((p) => p.track.nome),
    async play(track) {
      if (playing.has(track.id)) return;
      const rec = await OP.db.get('blobs', track.id);
      if (!rec) return OP.toast('Arquivo de áudio não encontrado — adicione de novo');
      if (cfg.exclusive) [...playing.values()].filter((p) => p.track.categoria === track.categoria).forEach((p) => audio.stop(p.track.id, 1.8));
      const url = URL.createObjectURL(rec.blob);
      const el = new Audio(url);
      el.loop = !!track.loop;
      el.preload = 'auto';
      const p = { el, url, track, fade: track.fadeIn > 0 ? 0 : 1, timer: null };
      playing.set(track.id, p);
      applyVol(p);
      el.onended = () => cleanup(track.id);
      el.onerror = () => { OP.toast('Não consegui tocar "' + track.nome + '"'); cleanup(track.id); };
      try { await el.play(); } catch (e) { OP.toast('Toque na tela e tente de novo'); cleanup(track.id); return; }
      if (track.fadeIn > 0) ramp(p, 1, track.fadeIn);
      emit();
    },
    stop(id, secs = 0.8) {
      const p = playing.get(id);
      if (!p) return;
      p.stopping = true;
      ramp(p, 0, secs, () => cleanup(id));
    },
    stopAll(secs = 1.2) { [...playing.keys()].forEach((id) => audio.stop(id, secs)); },
    toggle(track) { playing.has(track.id) && !playing.get(track.id).stopping ? audio.stop(track.id) : audio.play(track); },
    refreshVolumes() { playing.forEach(applyVol); },
    updateTrack(t) { const p = playing.get(t.id); if (p) { p.track = t; p.el.loop = !!t.loop; applyVol(p); } },
    setMaster(v) { cfg.master = v; audio.refreshVolumes(); }
  });
  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.setActionHandler('pause', () => audio.stopAll(0.3));
      navigator.mediaSession.setActionHandler('stop', () => audio.stopAll(0.3));
    } catch (e) {}
  }
  OP.audioCfg = cfg;

  /* ---------- UI ---------- */
  const blank = (nome, cat) => ({ id: uid(), nome, categoria: cat || 'Geral', cor: OP.pick(CORES), emoji: '🎵', loop: false, volume: 1, fadeIn: 0, criado: Date.now() });

  async function addFiles() {
    const files = await OP.pickFiles('audio/*', true);
    if (!files.length) return;
    const cat = st.cat || 'Geral';
    let n = 0;
    for (const f of files) {
      const nome = f.name.replace(/\.[a-z0-9]+$/i, '').replace(/[_]+/g, ' ').trim();
      const t = blank(nome || 'Faixa', cat);
      if (cat === 'Ambiente' || cat === 'Calmaria' || cat === 'Música') t.loop = true;
      try { await OP.db.put('blobs', { id: t.id, blob: f }); await OP.save('tracks', t); n++; } catch (e) { OP.toast('Falha ao guardar ' + f.name + ' (espaço?)'); }
    }
    if (n) OP.toast(n + (n > 1 ? ' faixas adicionadas' : ' faixa adicionada'));
    OP.views.sounds.redraw && OP.views.sounds.redraw();
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
  }

  function render(root) {
    const grid = h('div', { class: 'padgrid' });
    const count = h('div', { class: 'count' });
    const now = h('div', { class: 'np' });
    const pads = new Map();
    const bar = h('i');
    const draw = () => {
      const q = OP.norm(st.q);
      const arr = OP.data.tracks.filter((t) => (!st.cat || t.categoria === st.cat) && (!q || OP.norm(t.nome).includes(q))).sort((a, b) => a.categoria.localeCompare(b.categoria, 'pt') || a.nome.localeCompare(b.nome, 'pt'));
      pads.clear();
      count.textContent = arr.length + ' de ' + OP.data.tracks.length + ' faixas';
      grid.replaceChildren(...arr.map(pad));
      if (!arr.length) grid.replaceChildren(h('div', { style: { gridColumn: '1/-1' } }, OP.data.tracks.length ? OP.empty('sound', 'Nada encontrado', 'Troque a categoria ou a busca.') : OP.empty('sound', 'Nenhuma faixa ainda', 'Toque em ＋ e escolha os áudios baixados no celular (mp3, ogg, wav, m4a…).')));
      sync();
    };
    function pad(t) {
      const prog = h('div', { class: 'prog' });
      const b = h('div', { class: 'pad', role: 'button', tabindex: '0', style: { '--pc': t.cor }, onclick: () => audio.toggle(t) },
        h('div', { class: 'em' }, t.emoji), h('div', null, h('div', { class: 'nm' }, t.nome), h('div', { class: 'ct' }, t.categoria)),
        t.loop ? h('span', { class: 'lp' }, '⟳') : null, prog,
        h('button', { class: 'more', 'aria-label': 'Opções', onclick: (e) => { e.stopPropagation(); edit(t); } }, '⋯'));
      pads.set(t.id, { b, prog });
      return b;
    }
    function sync() {
      pads.forEach((v, id) => v.b.classList.toggle('playing', audio.isPlaying(id)));
      const n = audio.count();
      now.textContent = n ? '▶ Tocando: ' + audio.names().join(' · ') : 'Nada tocando';
      stopBtn.disabled = !n;
      stopBtn.style.opacity = n ? 1 : 0.45;
    }
    const stopBtn = h('button', { class: 'btn small danger', onclick: () => audio.stopAll(1.5) }, '■ Parar tudo');
    const master = h('input', { type: 'range', min: 0, max: 1, step: 0.01, value: cfg.master });
    master.oninput = () => audio.setMaster(+master.value);
    const excl = h('button', { class: 'chip' + (cfg.exclusive ? ' on' : ''), onclick: () => { cfg.exclusive = !cfg.exclusive; excl.classList.toggle('on', cfg.exclusive); OP.meta.set('sndExclusive', cfg.exclusive); OP.toast(cfg.exclusive ? 'Uma faixa por categoria (com fade)' : 'Faixas se sobrepõem livremente'); } }, '⇄ Uma por categoria');
    const mixer = h('div', { class: 'mixer' },
      h('div', { class: 'box' }, h('span', { class: 'muted sm', style: { flex: 'none' } }, '🔊'), master, stopBtn),
      now);
    const tb = h('div', { class: 'toolbar' },
      OP.searchBar('Buscar faixa…', st.q, (v) => ((st.q = v), draw())),
      h('div', { class: 'chips' }, excl),
      OP.chips([['', 'Todas'], ...CATS], st.cat, (v) => ((st.cat = v), draw())));
    root.append(mixer, tb, count, grid, h('button', { class: 'fab', 'aria-label': 'Adicionar sons', onclick: addFiles }, '＋'));
    const off = audio.on(sync);
    const tick = setInterval(() => {
      if (!document.body.contains(grid)) { clearInterval(tick); off(); return; }
      pads.forEach((v, id) => { v.prog.style.width = audio.isPlaying(id) ? audio.progress(id) * 100 + '%' : '0'; });
    }, 400);
    draw();
    OP.views.sounds.redraw = draw;
  }

  function edit(t) {
    const f = {
      nome: h('input', { value: t.nome }),
      cat: OP.sel(CATS, t.categoria),
      vol: h('input', { type: 'range', min: 0, max: 1, step: 0.01, value: t.volume ?? 1 }),
      fade: OP.numIn(t.fadeIn || 0, { step: '0.5', min: 0 }),
      loop: h('input', { type: 'checkbox', checked: !!t.loop })
    };
    let cor = t.cor, emoji = t.emoji;
    const cw = h('div', { class: 'chips', style: { flexWrap: 'wrap' } });
    const paintC = () => { cw.replaceChildren(...CORES.map((c) => h('button', { type: 'button', style: { width: '34px', height: '34px', borderRadius: '50%', background: c, border: c === cor ? '3px solid #fff' : '2px solid var(--line)' }, onclick: () => { cor = c; paintC(); } }))); };
    const ew = h('div', { class: 'chips', style: { flexWrap: 'wrap' } });
    const paintE = () => { ew.replaceChildren(...EMOJIS.map((e) => h('button', { type: 'button', class: 'chip' + (e === emoji ? ' on' : ''), style: { fontSize: '20px' }, onclick: () => { emoji = e; paintE(); } }, e))); };
    paintC(); paintE();
    const sh = OP.sheet({
      title: 'Editar faixa',
      body: h('div', null,
        OP.field('Nome', f.nome), OP.field('Categoria', f.cat),
        OP.field('Volume desta faixa', f.vol),
        OP.field('Fade-in (segundos)', f.fade),
        h('label', { class: 'switch' }, h('span', null, 'Repetir em loop', h('small', null, 'Ideal para ambiente e música de fundo')), f.loop),
        h('div', { class: 'sect' }, 'Cor'), cw, h('div', { class: 'sect' }, 'Ícone'), ew),
      foot: [
        h('button', { class: 'btn danger', onclick: async () => { if (await OP.confirm('Excluir "' + t.nome + '" do aparelho?')) { audio.stop(t.id, 0); await OP.remove('tracks', t.id); await OP.db.del('blobs', t.id); sh.close(true); OP.views.sounds.redraw(); OP.toast('Faixa excluída'); } } }, 'Excluir'),
        h('button', { class: 'btn primary', onclick: async () => {
          Object.assign(t, { nome: f.nome.value.trim() || t.nome, categoria: f.cat.value, volume: +f.vol.value, fadeIn: Math.max(0, OP.num(f.fade.value)), loop: f.loop.checked, cor, emoji });
          await OP.save('tracks', t); audio.updateTrack(t); sh.close(true); OP.views.sounds.redraw(); OP.toast('Faixa atualizada');
        } }, 'Salvar')
      ]
    });
  }

  OP.initSounds = async () => { cfg.exclusive = !!(await OP.meta.get('sndExclusive', false)); };
  OP.views.sounds = { title: 'Sons', sub: 'Soundboard da mesa', render };
})();
