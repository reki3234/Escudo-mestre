/* Aba Jogadores: mesma ficha dos NPCs, marcada com jogador:true (armazenada no store npcs) */
(function () {
  const { h, uid } = OP;
  const view = { q: '' };
  const list = () => OP.data.npcs.filter((n) => n.jogador);

  function card(n) {
    const calc = OP.nex && n.classe ? OP.nex.calc(n) : null;
    return h('button', { class: 'card', style: { '--ec': '#e0a030' }, onclick: () => OP.ficha.open('npcs', n.id) },
      h('div', { class: 'circle-n' }, (n.nex || '5%').replace('%', '')),
      h('div', { class: 'main' }, h('h3', null, n.nome), h('div', { class: 'meta' }, [n.jogadorNome ? 'Jogador: ' + n.jogadorNome : null, n.classe, n.trilha].filter(Boolean).join(' · ') || 'Sem classe'),
        n.live ? h('div', { class: 'livedot ' + OP.live.status(n), 'data-live': n.shareId }, OP.live.label(n)) : null,
        n.enviadoSig && !n.live && OP.share.sig(n) !== n.enviadoSig ? h('div', { class: 'pend' }, '● alterada desde o último envio') : null,
        h('div', { class: 'stats' }, h('span', { class: 'stat' }, h('small', null, 'PV'), h('b', null, n.pvAtual + '/' + n.pvMax)), h('span', { class: 'stat' }, h('small', null, 'SAN'), h('b', null, n.sanAtual + '/' + n.sanMax)), h('span', { class: 'stat pe' }, h('small', null, 'PE'), h('b', null, n.peAtual + '/' + n.peMax)))));
  }

  const blank = () => OP.fx.normalize({ id: uid(), shareId: uid(), jogador: true, nome: '', jogadorNome: '', sexo: 'M', idade: 25, profissao: '', nivel: 'treinado', attrs: { AGI: 1, FOR: 1, INT: 1, PRE: 1, VIG: 1 }, skills: {}, pvMax: 8, pvAtual: 8, aparencia: '', personalidade: '', mania: '', segredo: '', motivacao: '', criado: Date.now() }, 'npcs');

  function form(n, isNew, after) {
    const f = { nome: h('input', { value: n.nome, placeholder: 'Nome do agente' }), jog: h('input', { value: n.jogadorNome || '', placeholder: 'Nome do jogador' }), idade: OP.numIn(n.idade), prof: h('input', { value: n.profissao, placeholder: 'Origem / profissão' }),
      classe: OP.sel([['', '— definir depois —'], ...(window.OP_CLASSES ? ['Mundano', ...window.OP_CLASSES.classes.map((k) => k.nome)] : []).map((k) => [k, k])], n.classe || '') };
    const sh = OP.sheet({ title: isNew ? 'Novo jogador' : 'Identidade do agente', body: h('div', null, OP.field('Agente', f.nome), OP.field('Jogador', f.jog), h('div', { class: 'grid2' }, OP.field('Idade', f.idade), OP.field('Classe', f.classe)), OP.field('Origem / profissão', f.prof)),
      foot: [h('button', { class: 'btn', onclick: () => sh.close(true) }, 'Cancelar'), h('button', { class: 'btn primary', onclick: async () => {
        if (!f.nome.value.trim()) return OP.toast('Dê um nome ao agente');
        Object.assign(n, { nome: f.nome.value.trim(), jogadorNome: f.jog.value.trim(), idade: OP.num(f.idade.value), profissao: f.prof.value.trim(), classe: f.classe.value });
        if (isNew && n.classe && OP.nex) { const r = OP.nex.calc(n); if (r) { Object.assign(n, { pvMax: r.pv, pvAtual: r.pv, sanMax: r.san, sanAtual: r.san, peMax: r.pe, peAtual: r.pe, pePorTurno: r.pePT, dtRituais: r.dt, prof: r.k.proficiencias || '' }); } }
        await OP.save('npcs', n); if (isNew && OP.live) await OP.live.attach(n).catch(() => {}); sh.close(true);
        OP.views.players.redraw && OP.views.players.redraw();
        if (after) after();
        if (isNew) OP.ficha.open('npcs', n.id);
      } }, isNew ? 'Criar e abrir ficha' : 'Salvar')] });
  }

  function importSheet() {
    const t = h('textarea', { placeholder: 'Cole aqui o link ou o código da ficha…', style: { minHeight: '110px' } });
    const run = async (txt) => {
      try { const r = await OP.share.importText(txt); if (r.cancelled) return; sh.close(true); OP.views.players.redraw && OP.views.players.redraw(); OP.toast(r.updated ? 'Ficha atualizada' : 'Ficha importada'); OP.ficha.open('npcs', r.ficha.id); }
      catch (e) { OP.toast('Não consegui importar: ' + e.message, 3500); }
    };
    const sh = OP.sheet({ title: 'Importar ficha', body: h('div', null, t, h('div', { class: 'row', style: { marginTop: '10px' } },
      h('button', { class: 'btn', onclick: async () => { const [f] = await OP.pickFiles('.json,application/json,text/plain'); if (f) run(await f.text()); } }, 'Escolher arquivo'))),
      foot: [h('button', { class: 'btn primary', onclick: () => run(t.value) }, 'Importar')] });
  }

  function render(root) {
    const l = h('div', { class: 'list' });
    const draw = () => {
      const q = OP.norm(view.q);
      const arr = list().filter((n) => !q || OP.norm([n.nome, n.jogadorNome, n.classe].join(' ')).includes(q)).sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
      l.replaceChildren(...(arr.length ? arr.map(card) : [list().length ? OP.empty('user', 'Nada encontrado', '') : OP.empty('user', 'Sem jogadores', 'Toque em ＋ para criar o agente de um jogador.')]));
    };
    root.append(h('div', { class: 'toolbar' }, OP.searchBar('Buscar agente…', view.q, (v) => ((view.q = v), draw())), h('div', { class: 'chips' }, h('button', { class: 'chip', onclick: importSheet }, '⇩ Importar ficha'))), h('div', { style: { height: '10px' } }), l,
      h('button', { class: 'fab', 'aria-label': 'Novo jogador', onclick: () => form(blank(), true) }, '＋'));
    draw();
    view.redraw = draw;
  }

  Object.assign(view, { title: 'Jogadores', sub: 'Agentes da mesa', render, form });
  OP.views.players = view;
})();
