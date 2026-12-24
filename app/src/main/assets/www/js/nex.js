/* NEX (exposição paranormal): classe, nível, trilha, cálculos de PV/PE/SAN e ganhos por nível */
(function () {
  const { h, uid } = OP;
  const LIST = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 99];
  const idxOf = (n) => (n >= 99 ? 19 : n <= 0 ? -1 : Math.round(n / 5) - 1);
  const nexNum = (c) => { const n = parseInt(String(c.nex || '').replace('%', ''), 10); return isNaN(n) ? 5 : OP.clamp(n, 0, 99); };
  const classes = () => (window.OP_CLASSES ? [window.OP_CLASSES.mundano ? Object.assign({ tabela: [], poderes: [], trilhas: [] }, window.OP_CLASSES.mundano) : null, ...window.OP_CLASSES.classes].filter(Boolean) : []);
  const findClass = (nome) => classes().find((k) => k.nome === nome);

  /* eventos que o livro marca por nível (lidos da tabela da classe) */
  function ganhos(k, idx) {
    const t = (k.tabela || []).slice(0, Math.max(0, idx + 1));
    const cnt = (re) => t.filter((x) => re.test(x)).length;
    return { atributos: cnt(/aumento de atributo/i), poderes: cnt(/poder de/i), graus: cnt(/grau de treinamento/i), trilha: cnt(/habilidade de trilha/i), versatil: cnt(/versatilidade/i) > 0 };
  }

  function calc(c) {
    const k = findClass(c.classe);
    const n = nexNum(c), idx = idxOf(n);
    const steps = Math.max(0, idx);
    const VIG = (c.attrs && c.attrs.VIG) || 0, PRE = (c.attrs && c.attrs.PRE) || 0;
    if (!k) return null;
    const pePT = Math.max(1, idx + 1);
    const circ = k.nome === 'Ocultista' ? (n >= 85 ? 4 : n >= 55 ? 3 : n >= 25 ? 2 : n >= 5 ? 1 : 0) : null;
    return {
      k, n, idx,
      pv: k.pv[0] + VIG + steps * (k.pv[1] + VIG),
      pe: k.pe[0] + PRE + steps * (k.pe[1] + PRE),
      san: k.san[0] + steps * k.san[1],
      pePT, dt: 10 + pePT + PRE, circ, g: ganhos(k, idx)
    };
  }

  function addHab(c, nome, desc, origem) {
    if (c.habilidades.some((x) => x.origem === origem)) return false;
    c.habilidades.push({ id: uid(), nome, desc, origem });
    return true;
  }

  function panel(c, ctx) {
    const { save, flush, paint } = ctx;
    const classeSel = OP.sel([['', '— sem classe —'], ...classes().map((k) => [k.nome, k.nome])], c.classe || '');
    const nexSel = OP.sel(LIST.map((n) => [String(n), n + '%']), String(nexNum(c)));
    const k0 = findClass(c.classe);
    const trilhaSel = OP.sel([['', '— sem trilha —'], ...((k0 && k0.trilhas) || []).map((t) => [t.nome, t.nome])], c.trilha || '');
    classeSel.onchange = () => { c.classe = classeSel.value; c.trilha = ''; save(); paint(); };
    nexSel.onchange = () => { const n = +nexSel.value; c.nex = n + '%'; c.pePorTurno = Math.max(1, idxOf(n) + 1); save(); paint(); };
    trilhaSel.onchange = () => { c.trilha = trilhaSel.value; save(); paint(); };
    trilhaSel.disabled = !k0 || !(k0.trilhas || []).length || nexNum(c) < 10;

    const out = [h('div', { class: 'sect' }, 'Progressão (NEX)')];
    out.push(h('div', { class: 'row', style: { gap: '8px', flexWrap: 'wrap' } },
      OP.field('Classe', classeSel), OP.field('NEX', nexSel), OP.field('Trilha (a partir de 10%)', trilhaSel)));
    const r = calc(c);
    if (!r) { out.push(h('div', { class: 'muted sm', style: { padding: '4px 2px' } }, 'Escolha uma classe para calcular PV, PE e SAN por NEX.')); return out; }

    const cell = (l, v, atual) => h('div', { class: 'nx-c' }, h('small', null, l), h('b', null, v), atual != null && atual !== v ? h('em', null, 'ficha: ' + atual) : null);
    out.push(h('div', { class: 'nx-grid' },
      cell('PV', r.pv, c.pvMax), cell('SAN', r.san, c.sanMax), cell('PE', r.pe, c.peMax),
      cell('PE/turno', r.pePT, c.pePorTurno), cell('DT rituais', r.dt, c.dtRituais),
      cell('Círculo máx.', r.circ == null ? '—' : r.circ + 'º')));
    out.push(h('div', { class: 'muted sm', style: { margin: '4px 2px 8px' } },
      'PV = inicial + VIG + (VIG + ganho) por NEX · PE = inicial + PRE + (PRE + ganho) por NEX · DT = 10 + PE/turno + PRE. Ganhos acumulados: ' +
      r.g.atributos + ' aumento(s) de atributo, ' + r.g.poderes + ' poder(es) de ' + r.k.nome.toLowerCase() + ', ' + r.g.graus + ' grau(s) de treinamento' + (r.g.versatil ? ', versatilidade liberada' : '') + '.'));
    out.push(h('div', { class: 'row' },
      h('button', { class: 'btn small primary', onclick: async () => {
        c.pvMax = r.pv; c.pvAtual = r.pv; c.sanMax = r.san; c.sanAtual = r.san; c.peMax = r.pe; c.peAtual = r.pe;
        c.pePorTurno = r.pePT; c.dtRituais = r.dt; c.nex = r.n + '%';
        if (r.k.proficiencias) c.prof = r.k.proficiencias;
        await flush(); paint(); OP.toast('PV, SAN e PE recalculados para NEX ' + r.n + '%');
      } }, 'Aplicar cálculo à ficha'),
      h('button', { class: 'btn small', onclick: async () => {
        let n = 0;
        (r.k.habilidades || []).forEach((a) => { if (addHab(c, a.nome, a.texto, 'livro:' + r.k.nome + ':' + a.nome)) n++; });
        const tr = (r.k.trilhas || []).find((t) => t.nome === c.trilha);
        if (tr) tr.habilidades.filter((a) => a.nex <= r.n).forEach((a) => { if (addHab(c, a.nome + ' (NEX ' + a.nex + '%)', a.texto, 'livro:' + tr.nome + ':' + a.nex)) n++; });
        await flush(); paint(); OP.toast(n ? n + ' habilidade(s) adicionada(s)' : 'Nada novo para adicionar');
      } }, 'Adicionar habilidades até este NEX'),
      r.k.poderes && r.k.poderes.length ? h('button', { class: 'btn small ghost', onclick: () => powerPicker(c, r.k, ctx) }, '＋ Poder de ' + r.k.nome.toLowerCase()) : null));

    /* tabela por NEX */
    const rows = (r.k.tabela || []).map((txt, i) => {
      const n = i === 19 ? 99 : (i + 1) * 5;
      return h('div', { class: 'nx-row' + (i <= r.idx ? ' ok' : '') + (i === r.idx ? ' cur' : '') }, h('b', null, n + '%'), h('span', null, txt));
    });
    if (rows.length) out.push(h('div', { class: 'nx-tab' }, ...rows));

    /* trilha: habilidades com marcação */
    const tr = (r.k.trilhas || []).find((t) => t.nome === c.trilha);
    if (tr) {
      out.push(h('div', { class: 'k', style: { margin: '10px 2px 4px' } }, 'Trilha: ' + tr.nome));
      tr.habilidades.forEach((a) => out.push(h('div', { class: 'block hab' + (a.nex <= r.n ? '' : ' lock') },
        h('h4', null, 'NEX ' + a.nex + '% — ' + a.nome), h('p', null, a.texto))));
    }
    return out;
  }

  function powerPicker(c, k, ctx) {
    const list = h('div', { class: 'list' });
    const draw = (q) => {
      const nq = OP.norm(q || '');
      list.replaceChildren(...k.poderes.filter((p) => !nq || OP.norm(p.nome + ' ' + p.texto).includes(nq)).map((p) => {
        const have = c.habilidades.some((x) => x.origem === 'livro:poder:' + p.nome);
        return h('button', { class: 'block hab', style: { opacity: have ? 0.5 : 1 }, onclick: async () => {
          if (addHab(c, p.nome, p.texto + (p.pre ? ' (Pré-requisito: ' + p.pre + ')' : ''), 'livro:poder:' + p.nome)) { await ctx.flush(); ctx.paint(); OP.toast(p.nome + ' adicionado'); draw(q); }
        } }, h('h4', null, p.nome + (have ? ' ✓' : '')), p.pre ? h('div', { class: 'muted sm' }, 'Pré-requisito: ' + p.pre) : null, h('p', null, p.texto));
      }));
    };
    draw('');
    OP.sheet({ title: 'Poderes de ' + k.nome.toLowerCase(), body: h('div', null, OP.searchBar('Buscar poder…', '', (v) => draw(v)), list) });
  }

  OP.nex = { LIST, calc, panel, idxOf, findClass };
})();
