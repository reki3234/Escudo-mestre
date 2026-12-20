/* Bestiário (lista + identidade). A ficha completa fica em ficha.js */
(function () {
  const { h, uid } = OP;
  const TIPOS = ['Criatura', 'Humano', 'Animal', 'Espírito', 'Construto', 'Outro'];
  const TAMANHOS = ['Minúsculo', 'Pequeno', 'Médio', 'Grande', 'Enorme', 'Colossal'];
  const st = { q: '', el: '', tipo: '', sort: 'nome' };

  const blank = () =>
    OP.fx.normalize({
      id: uid(), nome: '', imagem: '', tipo: 'Criatura', elemento: 'Nenhum', tamanho: 'Médio', vd: '',
      pvMax: 10, pvAtual: 10, attrs: { AGI: 1, FOR: 1, INT: 0, PRE: 0, VIG: 1 }, skills: {},
      sanDT: '', sanDano: '', sanNota: '', criado: Date.now()
    }, 'creatures');

  function card(c) {
    const thumb = h('div', { class: 'thumb' }, c.imagem ? null : OP.icon('skull'));
    if (c.imagem) thumb.style.backgroundImage = 'url("' + c.imagem + '")';
    return h(
      'button',
      { class: 'card ' + OP.elCls(c.elemento), onclick: () => OP.ficha.open('creatures', c.id) },
      thumb,
      h('div', { class: 'main' },
        h('h3', null, c.nome || '(sem nome)'),
        h('div', { class: 'meta' }, [c.vd !== '' && c.vd != null ? 'VD ' + c.vd : null, c.tipo, c.elemento !== 'Nenhum' ? c.elemento : null, c.tamanho].filter(Boolean).join(' · ')),
        h('div', { class: 'stats' },
          h('span', { class: 'stat pv' }, h('small', null, 'PV'), h('b', null, c.pvMax)),
          h('span', { class: 'stat def' }, h('small', null, 'DEF'), h('b', null, OP.fx.defesa(c))),
          c.sanDano ? h('span', { class: 'stat san' }, h('small', null, 'SAN'), h('b', null, c.sanDano)) : null))
    );
  }

  function render(root) {
    const list = h('div', { class: 'list' });
    const count = h('div', { class: 'count' });
    const draw = () => {
      const q = OP.norm(st.q);
      const arr = OP.data.creatures.filter(
        (c) => (!st.el || c.elemento === st.el) && (!st.tipo || c.tipo === st.tipo) && (!q || OP.norm([c.nome, c.tipo, c.elemento, (c.habilidades || []).map((x) => x.nome).join(' ')].join(' ')).includes(q))
      );
      arr.sort((a, b) => (st.sort === 'vd' ? OP.num(b.vd, -1) - OP.num(a.vd, -1) : st.sort === 'pv' ? b.pvMax - a.pvMax : a.nome.localeCompare(b.nome, 'pt')));
      count.textContent = arr.length + ' de ' + OP.data.creatures.length + ' criaturas';
      list.replaceChildren(...(arr.length ? arr.map(card) : [OP.data.creatures.length ? OP.empty('skull', 'Nada encontrado', 'Tente outro filtro.') : OP.empty('skull', 'Bestiário vazio', 'Toque em ＋ para registrar a primeira criatura.')]));
    };
    const tb = h('div', { class: 'toolbar' },
      OP.searchBar('Buscar criatura, habilidade…', st.q, (v) => ((st.q = v), draw())),
      OP.chips([['', 'Todos'], ...OP.ELEMENTS], st.el, (v) => ((st.el = v), draw()), true),
      OP.chips([['', 'Qualquer tipo'], ...TIPOS], st.tipo, (v) => ((st.tipo = v), draw())),
      OP.chips([['nome', 'A–Z'], ['vd', 'Maior VD'], ['pv', 'Mais PV']], st.sort, (v) => ((st.sort = v), draw())));
    root.append(tb, count, list, h('button', { class: 'fab', 'aria-label': 'Nova criatura', onclick: () => form(blank(), true) }, '＋'));
    draw();
    OP.views.bestiary.redraw = draw;
  }

  /* identidade: nome, imagem, tipo, elemento, tamanho, VD. Atributos/PV/perícias… ficam na ficha. */
  function form(c, isNew, after) {
    const f = {
      nome: h('input', { value: c.nome, placeholder: 'Ex.: O Penitente' }),
      tipo: OP.sel(TIPOS, c.tipo), el: OP.sel(['Nenhum', ...OP.ELEMENTS], c.elemento), tam: OP.sel(TAMANHOS, c.tamanho), vd: OP.numIn(c.vd)
    };
    let img = c.imagem;
    const prev = h('div', { style: { width: '84px', height: '84px', borderRadius: '14px', background: '#0b0b0e center/cover', border: '1px solid var(--line)', flex: 'none', display: 'grid', placeItems: 'center', color: 'var(--muted)' } });
    const setPrev = () => { prev.style.backgroundImage = img ? 'url("' + img + '")' : ''; prev.replaceChildren(img ? '' : OP.icon('skull')); const s = prev.querySelector('svg'); if (s) s.style.cssText = 'width:30px;height:30px'; };
    setPrev();
    const body = h('div', null,
      h('div', { class: 'row', style: { alignItems: 'center', flexWrap: 'nowrap', marginTop: '6px' } }, prev,
        h('div', { style: { flex: 1, display: 'grid', gap: '8px' } },
          h('button', { class: 'btn small', type: 'button', onclick: async () => { const [fl] = await OP.pickFiles('image/*'); if (fl) { try { img = await OP.imgToData(fl); setPrev(); } catch (e) { OP.toast('Não consegui ler essa imagem'); } } } }, 'Escolher imagem'),
          h('button', { class: 'btn small ghost', type: 'button', onclick: () => { img = ''; setPrev(); } }, 'Remover imagem'))),
      OP.field('Nome', f.nome),
      h('div', { class: 'grid2' }, OP.field('Tipo', f.tipo), OP.field('Elemento', f.el)),
      h('div', { class: 'grid2' }, OP.field('Tamanho', f.tam), OP.field('VD (valor de desafio)', f.vd)),
      isNew ? h('div', { class: 'muted sm', style: { marginTop: '14px' } }, 'Depois de salvar, a ficha abre para você preencher atributos, vida, defesa, perícias, armas, rituais e habilidades.') : null);
    const sh = OP.sheet({
      title: isNew ? 'Nova criatura' : 'Identidade da criatura', body,
      foot: [
        h('button', { class: 'btn', onclick: () => sh.close(true) }, 'Cancelar'),
        h('button', { class: 'btn primary', onclick: async () => {
          const nome = f.nome.value.trim();
          if (!nome) return OP.toast('Dê um nome à criatura');
          Object.assign(c, { nome, imagem: img, tipo: f.tipo.value, elemento: f.el.value, tamanho: f.tam.value, vd: f.vd.value === '' ? '' : OP.num(f.vd.value) });
          await OP.save('creatures', c);
          sh.close(true);
          OP.views.bestiary.redraw && OP.views.bestiary.redraw();
          if (after) after();
          if (isNew) OP.ficha.open('creatures', c.id);
        } }, isNew ? 'Criar e abrir ficha' : 'Salvar')
      ]
    });
  }

  OP.views.bestiary = { title: 'Bestiário', sub: 'Criaturas & ameaças', render, form };
})();
