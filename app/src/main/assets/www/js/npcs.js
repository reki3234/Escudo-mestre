/* NPCs: gerador + lista salva (ficha completa em ficha.js) */
(function () {
  const { h, uid } = OP;
  const D = window.OP_NPC;
  const AT = ['AGI', 'FOR', 'INT', 'PRE', 'VIG'];
  const NIVEIS = {
    civil: { nome: 'Civil comum', base: [2, 1, 1, 0, 0], pv: [6, 2], nex: '5%' },
    treinado: { nome: 'Treinado(a)', base: [3, 2, 1, 1, 0], pv: [12, 3], nex: '20%' },
    veterano: { nome: 'Veterano(a)', base: [3, 3, 2, 1, 1], pv: [20, 4], nex: '50%' },
    elite: { nome: 'Elite', base: [4, 3, 3, 2, 1], pv: [32, 5], nex: '80%' }
  };
  const gen = { sexo: '', idade: '', prof: '', nivel: 'civil', cur: null, locks: {} };
  const view = { tab: 'gerar', q: '' };

  const pvOf = (n, vig) => NIVEIS[n].pv[0] + NIVEIS[n].pv[1] * vig;

  function makeAttrs(prof, nivel) {
    const vals = NIVEIS[nivel].base.slice().sort((a, b) => b - a);
    const bias = OP.shuffle(prof.bias);
    const rest = OP.shuffle(AT.filter((a) => !bias.includes(a)));
    const out = {};
    [...bias, ...rest].forEach((a, i) => (out[a] = vals[i]));
    return out;
  }
  const nameFor = (sexo) => OP.pick(sexo === 'F' ? D.fem : D.masc) + ' ' + OP.pick(D.sobre) + (Math.random() < 0.35 ? ' ' + OP.pick(D.sobre) : '');
  function ageFor(faixa) {
    const r = faixa === 'jovem' ? [18, 29] : faixa === 'idoso' ? [60, 86] : faixa === 'adulto' ? [30, 59] : OP.pick([[18, 29], [30, 59], [30, 59], [60, 82]]);
    return OP.rint(r[0], r[1]);
  }
  /* recalcula tudo que depende de atributos / nível */
  function derive(n) {
    n.pvMax = n.pvAtual = pvOf(n.nivel, n.attrs.VIG);
    n.sanMax = n.sanAtual = 8 + 2 * n.attrs.PRE;
    n.peMax = n.peAtual = Math.max(2, n.attrs.PRE + 1);
    n.pePorTurno = Math.max(1, Math.ceil(parseInt(NIVEIS[n.nivel].nex, 10) / 20));
    n.nex = NIVEIS[n.nivel].nex;
    n.defEquip = 0; n.defOutros = 0;
  }
  function applyProf(n, p, withAttrs) {
    n.profissao = p.n;
    n.skills = {};
    p.per.forEach((k) => (n.skills[k] = { treino: 5, outros: 0 }));
    n.itens = OP.shuffle(p.itens).slice(0, 2 + (Math.random() < 0.5 ? 1 : 0)).join(', ');
    if (withAttrs) { n.attrs = makeAttrs(p, n.nivel); derive(n); }
  }
  const profOf = (n) => D.prof.find((p) => p.n === n.profissao) || D.prof[0];

  function generate() {
    const old = gen.cur;
    const keep = (k, fn) => (old && gen.locks[k] ? old[k] : fn());
    const sexo = keep('sexo', () => gen.sexo || OP.pick(['M', 'F']));
    const n = { id: uid(), sexo, nivel: gen.nivel, nome: keep('nome', () => nameFor(sexo)), idade: keep('idade', () => ageFor(gen.idade)), notas: '', criado: Date.now() };
    const p = old && gen.locks.profissao ? profOf(old) : D.prof.find((x) => x.n === gen.prof) || OP.pick(D.prof);
    applyProf(n, p, true);
    if (old && gen.locks.profissao) { n.skills = old.skills; n.itens = old.itens; }
    if (old && gen.locks.attrs) { n.attrs = old.attrs; derive(n); }
    ['aparencia', 'personalidade', 'mania', 'segredo', 'motivacao'].forEach((k) => (n[k] = keep(k, () => OP.pick(D[k]))));
    return OP.fx.normalize(n, 'npcs');
  }
  const rerollField = {
    nome: (n) => (n.nome = nameFor(n.sexo)),
    idade: (n) => (n.idade = ageFor(gen.idade)),
    profissao: (n) => applyProf(n, OP.pick(D.prof), true),
    attrs: (n) => { n.attrs = makeAttrs(profOf(n), n.nivel); derive(n); },
    aparencia: (n) => (n.aparencia = OP.pick(D.aparencia)), personalidade: (n) => (n.personalidade = OP.pick(D.personalidade)),
    mania: (n) => (n.mania = OP.pick(D.mania)), segredo: (n) => (n.segredo = OP.pick(D.segredo)), motivacao: (n) => (n.motivacao = OP.pick(D.motivacao))
  };

  function render(root) {
    const seg = h('div', { class: 'seg' });
    const body = h('div');
    const paintSeg = () => {
      seg.replaceChildren(
        h('button', { class: view.tab === 'gerar' ? 'on' : '', onclick: () => { view.tab = 'gerar'; paintSeg(); paint(); } }, '🎲 Gerador'),
        h('button', { class: view.tab === 'salvos' ? 'on' : '', onclick: () => { view.tab = 'salvos'; paintSeg(); paint(); } }, 'Salvos (' + OP.data.npcs.filter((n) => !n.jogador).length + ')'));
    };
    const paint = () => {
      body.replaceChildren();
      root.querySelectorAll('.fab').forEach((f) => f.remove());
      if (view.tab === 'gerar') paintGen(body);
      else paintSaved(body, root);
    };
    root.append(seg, body);
    paintSeg();
    paint();
    OP.views.npcs.redraw = () => { paintSeg(); paint(); };
  }

  function paintGen(body) {
    const s = {
      sexo: OP.sel([['', 'Aleatório'], ['M', 'Masculino'], ['F', 'Feminino']], gen.sexo),
      idade: OP.sel([['', 'Aleatória'], ['jovem', 'Jovem (18–29)'], ['adulto', 'Adulto (30–59)'], ['idoso', 'Idoso (60+)']], gen.idade),
      prof: OP.sel([['', 'Aleatória'], ...D.prof.map((p) => [p.n, p.n])], gen.prof),
      nivel: OP.sel(Object.entries(NIVEIS).map(([k, v]) => [k, v.nome]), gen.nivel)
    };
    const out = h('div', { style: { marginTop: '14px' } });
    const go = () => { gen.sexo = s.sexo.value; gen.idade = s.idade.value; gen.prof = s.prof.value; gen.nivel = s.nivel.value; gen.cur = generate(); paintOut(); };
    function paintOut() {
      out.replaceChildren();
      const n = gen.cur;
      if (!n) return out.append(OP.empty('user', 'Pronto para gerar', 'Escolha as opções e toque em “Gerar NPC”.'));
      const line = (k, key, text, cls) => {
        const lock = h('button', { class: gen.locks[key] ? 'on' : '', 'aria-label': 'Travar campo', onclick: () => { gen.locks[key] = !gen.locks[key]; lock.classList.toggle('on', !!gen.locks[key]); lock.textContent = gen.locks[key] ? '🔒' : '🔓'; } }, gen.locks[key] ? '🔒' : '🔓');
        const re = h('button', { 'aria-label': 'Sortear de novo', onclick: () => { rerollField[key](n); paintOut(); } }, '🎲');
        return h('div', { class: 'gen-line' }, h('div', { class: 'k' }, k), h('div', { class: 'v ' + (cls || '') }, text), re, lock);
      };
      const trained = Object.keys(n.skills).join(', ');
      out.append(
        h('div', { class: 'block', style: { padding: '4px 12px' } },
          line('Nome', 'nome', n.nome, 'nm'),
          line('Idade', 'idade', n.idade + ' anos · ' + (n.sexo === 'F' ? 'feminino' : 'masculino')),
          line('Profissão', 'profissao', n.profissao),
          line('Aparência', 'aparencia', n.aparencia), line('Personalidade', 'personalidade', n.personalidade), line('Mania', 'mania', n.mania),
          line('Segredo', 'segredo', n.segredo), line('Motivação', 'motivacao', n.motivacao)),
        h('div', { class: 'dgrid' },
          h('div', { class: 'big pv' }, h('small', null, 'VIDA'), h('b', null, n.pvMax)),
          h('div', { class: 'big san' }, h('small', null, 'SANIDADE'), h('b', { style: { fontSize: '26px' } }, n.sanMax)),
          h('div', { class: 'big def' }, h('small', null, 'DEFESA'), h('b', null, OP.fx.defesa(n)))),
        h('div', { class: 'attrs' }, AT.map((a) => h('div', null, h('small', null, a), h('b', null, n.attrs[a])))),
        h('div', { class: 'row', style: { justifyContent: 'center', margin: '-4px 0 8px' } }, h('button', { class: 'btn small ghost', onclick: () => { rerollField.attrs(n); paintOut(); } }, '🎲 Sortear atributos')),
        h('div', { class: 'muted sm' }, 'Perícias treinadas: ' + trained), h('div', { class: 'muted sm' }, 'Itens: ' + n.itens),
        h('div', { class: 'row', style: { marginTop: '14px' } },
          h('button', { class: 'btn primary', onclick: async () => { const c = JSON.parse(JSON.stringify(n)); c.id = uid(); await OP.save('npcs', c); OP.toast('NPC salvo'); gen.cur = null; view.tab = 'salvos'; OP.views.npcs.redraw(); } }, 'Salvar NPC'),
          h('button', { class: 'btn', onclick: async () => { const c = JSON.parse(JSON.stringify(n)); c.id = uid(); await OP.save('npcs', c); gen.cur = null; view.tab = 'salvos'; OP.views.npcs.redraw(); OP.ficha.open('npcs', c.id); } }, 'Salvar e abrir ficha')));
    }
    body.append(
      h('div', { class: 'grid2' }, OP.field('Sexo', s.sexo), OP.field('Idade', s.idade)),
      OP.field('Profissão', s.prof), OP.field('Nível de preparo (define atributos, PV, SAN e NEX)', s.nivel),
      h('div', { class: 'row', style: { marginTop: '14px' } }, h('button', { class: 'btn primary', onclick: go }, OP.icon('d20'), 'Gerar NPC')),
      out);
    paintOut();
  }

  function card(n) {
    OP.fx.normalize(n, 'npcs');
    return h('button', { class: 'card', style: { '--ec': '#5b8def' }, onclick: () => OP.ficha.open('npcs', n.id) },
      h('div', { class: 'thumb', style: { fontSize: '20px' } }, (n.nome || '?').trim()[0]),
      h('div', { class: 'main' }, h('h3', null, n.nome), h('div', { class: 'meta' }, [n.profissao, n.idade ? n.idade + ' anos' : null, n.nex ? 'NEX ' + n.nex : null].filter(Boolean).join(' · ')),
        h('div', { class: 'stats' }, h('span', { class: 'stat pv' }, h('small', null, 'PV'), h('b', null, n.pvMax)), h('span', { class: 'stat san' }, h('small', null, 'SAN'), h('b', null, n.sanMax)), h('span', { class: 'stat def' }, h('small', null, 'DEF'), h('b', null, OP.fx.defesa(n))))));
  }
  function paintSaved(body, root) {
    const list = h('div', { class: 'list' });
    const draw = () => {
      const q = OP.norm(view.q);
      const arr = OP.data.npcs.filter((n) => !n.jogador && (!q || OP.norm([n.nome, n.profissao, n.segredo, n.notas].join(' ')).includes(q))).sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
      list.replaceChildren(...(arr.length ? arr.map(card) : [OP.data.npcs.length ? OP.empty('user', 'Nada encontrado', '') : OP.empty('user', 'Sem NPCs salvos', 'Gere um no gerador ou toque em ＋ para criar manualmente.')]));
    };
    body.append(OP.searchBar('Buscar NPC…', view.q, (v) => ((view.q = v), draw())), h('div', { style: { height: '12px' } }), list);
    root.append(h('button', { class: 'fab', 'aria-label': 'Novo NPC', onclick: () => form(blankNpc(), true) }, '＋'));
    draw();
  }

  const blankNpc = () => OP.fx.normalize({ id: uid(), nome: '', sexo: 'M', idade: 30, profissao: '', nivel: 'civil', attrs: { AGI: 1, FOR: 1, INT: 1, PRE: 1, VIG: 1 }, skills: {}, pvMax: 8, pvAtual: 8, aparencia: '', personalidade: '', mania: '', segredo: '', motivacao: '', criado: Date.now() }, 'npcs');

  /* identidade do NPC (o resto é na ficha) */
  function form(n, isNew, after) {
    const f = { nome: h('input', { value: n.nome }), sexo: OP.sel([['M', 'Masculino'], ['F', 'Feminino']], n.sexo), idade: OP.numIn(n.idade), prof: h('input', { value: n.profissao, placeholder: 'Ex.: Policial militar' }) };
    const sh = OP.sheet({
      title: isNew ? 'Novo NPC' : 'Identidade do NPC',
      body: h('div', null, OP.field('Nome', f.nome), h('div', { class: 'grid2' }, OP.field('Sexo', f.sexo), OP.field('Idade', f.idade)), OP.field('Profissão', f.prof),
        isNew ? h('div', { class: 'muted sm', style: { marginTop: '14px' } }, 'Depois de salvar, a ficha abre para você preencher atributos, vida, defesa, perícias, armas, rituais e habilidades.') : null),
      foot: [
        h('button', { class: 'btn', onclick: () => sh.close(true) }, 'Cancelar'),
        h('button', { class: 'btn primary', onclick: async () => {
          const nome = f.nome.value.trim();
          if (!nome) return OP.toast('Dê um nome ao NPC');
          Object.assign(n, { nome, sexo: f.sexo.value, idade: OP.num(f.idade.value), profissao: f.prof.value.trim() });
          await OP.save('npcs', n);
          sh.close(true);
          if (isNew) view.tab = 'salvos';
          OP.views.npcs.redraw && OP.views.npcs.redraw();
          if (after) after();
          if (isNew) OP.ficha.open('npcs', n.id);
        } }, isNew ? 'Criar e abrir ficha' : 'Salvar')
      ]
    });
  }

  OP.views.npcs = { title: 'NPCs', sub: 'Gerador & elenco', render, form };
})();
