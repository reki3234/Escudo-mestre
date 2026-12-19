/* Ficha completa (criaturas e NPCs): atributos em pentágono, barras, defesa, perícias,
   armas do catálogo (cópias editáveis), rituais e habilidades. */
(function () {
  const { h, uid } = OP;
  const AT = ['AGI', 'FOR', 'INT', 'PRE', 'VIG'];
  const ATN = { AGI: 'AGILIDADE', FOR: 'FORÇA', INT: 'INTELECTO', PRE: 'PRESENÇA', VIG: 'VIGOR' };
  /* [nome, atributo, marcas]  (+ penalidade de carga · * somente treinada) */
  OP.SKILLS = [
    ['Acrobacia', 'AGI', '+'], ['Adestramento', 'PRE', '*'], ['Artes', 'PRE', '*'], ['Atletismo', 'FOR', ''], ['Atualidades', 'INT', ''],
    ['Ciências', 'INT', '*'], ['Crime', 'AGI', '*+'], ['Diplomacia', 'PRE', ''], ['Enganação', 'PRE', ''], ['Fortitude', 'VIG', ''],
    ['Furtividade', 'AGI', '+'], ['Iniciativa', 'AGI', ''], ['Intimidação', 'PRE', ''], ['Intuição', 'PRE', ''], ['Investigação', 'INT', ''],
    ['Luta', 'FOR', ''], ['Medicina', 'INT', ''], ['Ocultismo', 'INT', '*'], ['Percepção', 'PRE', ''], ['Pilotagem', 'AGI', '*'],
    ['Pontaria', 'AGI', ''], ['Profissão', 'INT', '*'], ['Reflexos', 'AGI', ''], ['Religião', 'PRE', '*'], ['Sobrevivência', 'INT', ''],
    ['Tática', 'INT', '*'], ['Tecnologia', 'INT', '*'], ['Vontade', 'PRE', '']
  ];
  const SK = {};
  OP.SKILLS.forEach((s) => (SK[s[0]] = { attr: s[1], mark: s[2] }));

  /* ---------- regras / migração ---------- */
  const fx = (OP.fx = {
    attr: (c, a) => +((c.attrs || {})[a]) || 0,
    skill(c, n) { const s = (c.skills || {})[n] || {}; return { treino: +s.treino || 0, outros: +s.outros || 0 }; },
    bonus(c, n) { const s = fx.skill(c, n); return s.treino + s.outros; },
    defesa: (c) => 10 + fx.attr(c, 'AGI') + (+c.defEquip || 0) + (+c.defOutros || 0),
    esquiva: (c) => fx.defesa(c) + fx.bonus(c, 'Reflexos'),
    bloqueio: (c) => (c.bloqueio === '' || c.bloqueio == null ? fx.bonus(c, 'Fortitude') : +c.bloqueio || 0),
    normalize(c, store) {
      const npc = store === 'npcs';
      c.attrs = Object.assign({ AGI: 0, FOR: 0, INT: 0, PRE: 0, VIG: 0 }, c.attrs || {});
      if (!c.skills || typeof c.pericias === 'string') {
        c.skills = c.skills || {};
        const txt = typeof c.pericias === 'string' ? c.pericias : '';
        if (txt) {
          let used = 0;
          OP.SKILLS.forEach(([n]) => {
            const m = txt.match(new RegExp(n + '\\s*([+\\-]\\s*\\d+)?', 'i'));
            if (m) { used++; if (m[1]) c.skills[n] = { treino: 0, outros: parseInt(m[1].replace(/\s/g, ''), 10) }; else c.skills[n] = { treino: 5, outros: 0 }; }
          });
          if (!used) c.periciasTxt = txt;
        }
        delete c.pericias;
      }
      if (c.defEquip === undefined) { c.defEquip = 0; c.defOutros = typeof c.defesa === 'number' ? c.defesa - 10 - c.attrs.AGI : 0; }
      delete c.defesa;
      if (c.bloqueio === undefined) c.bloqueio = '';
      c.pvMax = +c.pvMax || 0; c.pvAtual = c.pvAtual == null ? c.pvMax : +c.pvAtual;
      if (c.sanMax === undefined) { c.sanMax = npc ? 10 : 0; c.sanAtual = c.sanMax; }
      if (c.peMax === undefined) { c.peMax = npc ? 3 : 0; c.peAtual = c.peMax; }
      if (npc && c.nex === undefined) { c.nex = '5%'; c.pePorTurno = 1; }
      if (!c.desloc) c.desloc = '9 m / 6 q';
      ['protecao', 'resist', 'imun', 'vuln', 'prof', 'itens', 'notas'].forEach((k) => { if (typeof c[k] !== 'string') c[k] = ''; });
      if (Array.isArray(c.ataques) && c.ataques.length && !c.armas) {
        c.armas = c.ataques.map((a) => {
          const cr = OP.parseCrit(a.crit);
          return { id: uid(), origem: '', nome: a.nome || 'Ataque', grupo: 'Especial', prof: '—', empunhadura: '—', dano: a.dano || '—', danoAlt: '', critMargem: a.crit ? cr.margin : 0, critMult: a.crit ? cr.mult : 0, tipoDano: '—', alcance: a.alcance || '—', categoria: '0', espacos: 0, municao: '', efeito: '', pericia: '', bonusAtq: OP.num(String(a.teste || '').replace(/[^\d+\-]/g, ''), 0), bonusDano: 0 };
        });
      }
      delete c.ataques;
      if (!Array.isArray(c.armas)) c.armas = [];
      if (!Array.isArray(c.rituais)) c.rituais = [];
      if (!Array.isArray(c.habilidades)) c.habilidades = [];
      if (!Array.isArray(c.inventario)) c.inventario = [];
      if (!Array.isArray(c.condicoes)) c.condicoes = [];
      return c;
    }
  });

  /* ---------- ficha ---------- */
  const POS = { AGI: [150, 48], INT: [245, 117], VIG: [209, 229], PRE: [91, 229], FOR: [55, 117] };

  function shieldSVG(n) {
    const ns = 'http://www.w3.org/2000/svg';
    const s = document.createElementNS(ns, 'svg');
    s.setAttribute('viewBox', '0 0 64 74'); s.setAttribute('class', 'shield');
    s.innerHTML = '<path d="M32 3 L59 12 V37 C59 54 47 66 32 71 C17 66 5 54 5 37 V12 Z" fill="#0d0d10" stroke="#ebe6dc" stroke-width="3" stroke-linejoin="round"/>' +
      '<text x="32" y="43" text-anchor="middle" font-size="24" font-weight="700" fill="#ebe6dc" font-family="system-ui,sans-serif">' + n + '</text>';
    return s;
  }

  function open(store, id) {
    const c = OP.data[store].find((x) => x.id === id);
    if (!c) return;
    fx.normalize(c, store);
    const npc = store === 'npcs';
    const view = OP.views[c.jogador ? 'players' : npc ? 'npcs' : 'bestiary'];
    let edit = false;
    let t, dead = false;
    const save = () => { if (dead) return; clearTimeout(t); t = setTimeout(() => !dead && OP.save(store, c), 250); };
    const flush = () => { clearTimeout(t); return dead ? Promise.resolve() : OP.save(store, c); };
    const root = h('div', { class: 'ficha' });
    const pencil = h('button', { class: 'icon-btn', 'aria-label': 'Modo de edição', onclick: () => { edit = !edit; pencil.classList.toggle('on', edit); paint(); OP.toast(edit ? 'Modo de edição ligado' : 'Modo de edição desligado', 1200); } }, OP.icon('pencil'));

    /* campos básicos */
    const inp = (val, on, o) => {
      o = o || {};
      const i = h('input', { class: 'ul' + (o.cls ? ' ' + o.cls : ''), value: val ?? '', type: o.num ? 'number' : 'text', inputmode: o.num ? 'numeric' : null, placeholder: o.ph || '', step: o.step || null, style: o.style || null });
      i.onchange = () => { on(o.num ? (i.value === '' ? '' : OP.num(i.value)) : i.value.trim()); save(); if (o.repaint) paint(); };
      i.onfocus = () => i.select && o.num && i.select();
      return i;
    };
    const labeled = (label, node, cls) => h('div', { class: 'lbx ' + (cls || '') }, node, h('small', null, label));
    const line = (label, key, ph) => h('div', { class: 'ln' }, h('span', null, label), inp(c[key], (v) => (c[key] = v), { ph }));
    const area = (label, key) => {
      const a = h('textarea', { class: 'tx', placeholder: '…' }, c[key] || '');
      a.onchange = () => { c[key] = a.value.trim(); save(); };
      return h('div', { class: 'ar' }, h('div', { class: 'k' }, label), a);
    };

    /* ----- atributos ----- */
    function attrNode(a) {
      const [x, y] = POS[a];
      const v = c.attrs[a];
      const num = h('button', { class: 'anum', 'aria-label': 'Rolar ' + ATN[a], onclick: () => {
        const r = OP.dice.test(v, 0);
        OP.showRoll(c.nome + ' — ' + a, r.total, (v > 0 ? v + 'd20' : '2d20 (pior)') + ' [' + r.rs.join(', ') + ']', r.crit ? 'crit' : r.fail ? 'fail' : '', r.crit ? '20 NATURAL' : r.fail ? 'FALHA' : '');
      } }, String(v));
      const ctrl = edit ? h('div', { class: 'ctrl' },
        h('button', { onclick: () => { c.attrs[a] = Math.max(0, v - 1); save(); paint(); } }, '−'),
        h('button', { onclick: () => { c.attrs[a] = Math.min(9, v + 1); save(); paint(); } }, '+')) : null;
      return h('div', { class: 'anode', style: { left: x - 39 + 'px', top: y - 39 + 'px' } }, num, h('small', null, ATN[a]), h('b', null, a), ctrl);
    }
    function pentagon() {
      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 300 290'); svg.setAttribute('class', 'pent-bg');
      svg.innerHTML = '<circle cx="150" cy="148" r="112" fill="none" stroke="#2b2b35" stroke-width="1.5" stroke-dasharray="2 7"/>' +
        '<circle cx="150" cy="148" r="70" fill="none" stroke="#7e1620" stroke-width="1.5"/>' +
        Object.values(POS).map(([x, y]) => '<line x1="150" y1="148" x2="' + x + '" y2="' + y + '" stroke="#ebe6dc" stroke-width="2.4" opacity=".55"/>').join('');
      return h('div', { class: 'pent' }, svg, h('div', { class: 'pent-core' }, 'ATRIBUTOS'), AT.map(attrNode));
    }

    /* ----- barras ----- */
    function bar(label, color, cur, max) {
      const fill = h('i'); const txt = h('span');
      const upd = () => {
        const mx = Math.max(0, +c[max] || 0);
        c[cur] = OP.clamp(+c[cur] || 0, 0, mx);
        fill.style.width = (mx ? (c[cur] / mx) * 100 : 0) + '%';
        txt.textContent = c[cur] + '/' + mx;
      };
      const step = (n) => () => { c[cur] = (+c[cur] || 0) + n; upd(); save(); };
      const b = (t, n) => h('button', { class: 'bb', onclick: step(n), 'aria-label': (n > 0 ? '+' : '') + n }, t);
      upd();
      return h('div', { class: 'barw' }, h('div', { class: 'bl' }, label),
        h('div', { class: 'bar2', style: { '--bc': color } }, fill, h('div', { class: 'bcnt' }, b('«', -5), b('‹', -1),
          h('button', { class: 'bmid', onclick: () => OP.numDialog(label, [{ label: 'Atual', value: c[cur] }, { label: 'Máximo', value: c[max] }], ([a, m]) => { c[max] = Math.max(0, m); c[cur] = OP.clamp(a, 0, c[max]); save(); paint(); }) }, txt),
          b('›', 1), b('»', 5))));
    }

    /* ----- perícias ----- */
    function rollSkill(n) {
      const a = SK[n].attr; const dice = fx.attr(c, a); const b = fx.bonus(c, n);
      const r = OP.dice.test(dice, b);
      OP.showRoll(c.nome + ' — ' + n, r.total, (dice > 0 ? dice + 'd20' : '2d20 (pior)') + ' [' + r.rs.join(', ') + '] → ' + r.die + (b ? (b > 0 ? ' +' : ' −') + Math.abs(b) : ''), r.crit ? 'crit' : r.fail ? 'fail' : '', r.crit ? '20 NATURAL' : r.fail ? 'FALHA' : '');
    }
    function skills() {
      const num = (n, k) => {
        const i = h('input', { class: 'ul sm', type: 'number', inputmode: 'numeric', step: k === 'treino' ? 5 : 1, value: fx.skill(c, n)[k] });
        i.onfocus = () => i.select();
        i.onchange = () => { c.skills[n] = Object.assign({ treino: 0, outros: 0 }, c.skills[n], { [k]: OP.num(i.value) }); save(); paint(); };
        return i;
      };
      return h('div', { class: 'skills' },
        h('div', { class: 'sh' }, h('span'), h('span', { class: 'sn' }, 'PERÍCIA'), h('span', null, 'DADOS'), h('span', null, 'BÔNUS'), h('span', null, 'Treino'), h('span', null, 'Outros')),
        OP.SKILLS.map(([n, a, m]) => {
          const s = fx.skill(c, n); const tot = s.treino + s.outros; const tr = s.treino > 0 || s.outros > 0;
          return h('div', { class: 'srow' + (tr ? ' tr' : '') },
            h('button', { class: 'sdice', 'aria-label': 'Rolar ' + n, onclick: () => rollSkill(n) }, OP.icon('d20')),
            h('span', { class: 'sn' }, n + m), h('span', { class: 'sa' }, a), h('span', { class: 'sb' }, '(' + tot + ')'), num(n, 'treino'), num(n, 'outros'));
        }),
        h('div', { class: 'foot' }, '+ Penalidade de carga. * Somente treinada.'),
        c.periciasTxt ? h('div', { class: 'foot', style: { color: 'var(--muted)' } }, 'Anotado antes: ' + c.periciasTxt) : null);
    }

    /* ----- armas ----- */
    const wBonus = (w) => (SK[w.pericia] ? fx.bonus(c, w.pericia) : 0) + (+w.bonusAtq || 0);
    const hasAtk = (w) => w.critMult > 0 || !!SK[w.pericia];
    const dmgExpr = (w) => { const b = +w.bonusDano || 0; return w.dano + (b ? (b > 0 ? '+' : '') + b : ''); };
    function attack(w) {
      const m = SK[w.pericia]; const b = wBonus(w); const margin = w.critMult > 0 ? +w.critMargem || 20 : 21;
      if (m) {
        const n = fx.attr(c, m.attr); const r = OP.dice.test(n, b, margin);
        OP.showRoll(c.nome + ' — ' + w.nome, r.total, (n > 0 ? n + 'd20' : '2d20 (pior)') + ' [' + r.rs.join(', ') + '] → ' + r.die + (b ? (b > 0 ? ' +' : ' −') + Math.abs(b) : ''), r.crit ? 'crit' : r.fail ? 'fail' : '', r.crit ? 'CRÍTICO!' : r.fail ? 'FALHA' : '');
      } else OP.attackRoll(c.nome + ' — ' + w.nome, b, margin);
    }
    const editWeapon = (w, isNew) => OP.weaponForm(w, isNew, { local: true,
      onSave: async (out) => { if (isNew) c.armas.push(out); else Object.assign(w, out); await flush(); paint(); },
      onDelete: async () => { c.armas = c.armas.filter((x) => x !== w); await flush(); paint(); } });
    function weaponCard(w) {
      const ok = w.dano && w.dano !== '—' && OP.dice.parse(dmgExpr(w));
      const b = wBonus(w);
      return h('div', { class: 'wcard' },
        h('div', { class: 'wh' }, h('div', { class: 'wn' }, w.nome, w.origem ? h('small', null, ' · do catálogo') : null),
          h('button', { class: 'icon-btn sm', 'aria-label': 'Editar arma', onclick: () => editWeapon(w, false) }, OP.icon('pencil'))),
        h('div', { class: 'meta' }, [w.dano !== '—' ? w.dano : null, w.critMult ? 'crít ' + (w.critMargem < 20 ? w.critMargem + '/' : '') + '×' + w.critMult : null, w.tipoDano !== '—' ? w.tipoDano : null, w.alcance !== '—' ? w.alcance : null, w.municao || null].filter(Boolean).join(' · ') || ' '),
        w.efeito ? h('div', { class: 'wef' }, w.efeito) : null,
        h('div', { class: 'wb' },
          hasAtk(w) ? h('button', { class: 'rollbtn', onclick: () => attack(w) }, OP.icon('d20'), 'Atacar ' + (b >= 0 ? '+' : '−') + Math.abs(b)) : null,
          ok ? h('button', { class: 'rollbtn', onclick: () => OP.rollExpr('Dano — ' + w.nome, dmgExpr(w)) }, 'Dano ' + dmgExpr(w)) : null,
          ok && w.critMult ? h('button', { class: 'rollbtn crit', onclick: () => OP.rollExpr('Dano — ' + w.nome, dmgExpr(w), w.critMult) }, 'Crítico ×' + w.critMult) : null));
    }

    /* ----- rituais ----- */
    function ritualDetail(r) {
      const sh = OP.sheet({ title: 'Ritual da ficha', body: OP.ritualBody(r), foot: [
        h('button', { class: 'btn', onclick: () => { sh.close(true); OP.ritualForm(r, false, { local: true, onSave: async (out) => { Object.assign(r, out); await flush(); paint(); }, onDelete: async () => { c.rituais = c.rituais.filter((x) => x !== r); await flush(); paint(); } }); } }, 'Editar'),
        h('button', { class: 'btn primary', onclick: () => {
          if (!(c.peMax > 0)) return OP.toast('Esta ficha não tem PE — defina o máximo na barra de Esforço');
          if (c.peAtual < r.pe) return OP.toast('PE insuficiente (' + c.peAtual + '/' + r.pe + ')');
          c.peAtual -= r.pe; save(); paint(); sh.close(true); OP.toast(r.nome + ' conjurado (−' + r.pe + ' PE)');
        } }, 'Conjurar (−' + r.pe + ' PE)')] });
    }
    function ritualCard(r) {
      return h('button', { class: 'card ' + OP.elCls(r.elemento), style: { padding: '10px 12px' }, onclick: () => ritualDetail(r) },
        h('div', { class: 'circle-n', style: { width: '40px', height: '40px', fontSize: '16px' } }, r.circulo + 'º'),
        h('div', { class: 'main' }, h('h3', { style: { fontSize: '16px' } }, r.nome), h('div', { class: 'meta', style: { margin: 0 } }, [r.elemento, r.execucao, r.alcance, r.duracao].filter(Boolean).join(' · '))),
        h('span', { class: 'stat pe', style: { position: 'relative', zIndex: 1 } }, h('small', null, 'PE'), h('b', null, r.pe)));
    }

    /* ----- habilidades ----- */
    function habForm(hb, isNew) {
      const n = h('input', { value: hb.nome || '', placeholder: 'Nome da habilidade' });
      const d = h('textarea', { style: { minHeight: '140px' }, placeholder: 'Descrição / regra' }, hb.desc || '');
      const sh = OP.sheet({ title: isNew ? 'Nova habilidade' : 'Editar habilidade', body: h('div', null, OP.field('Nome', n), OP.field('Descrição', d)), foot: [
        !isNew ? h('button', { class: 'btn danger', onclick: async () => { if (await OP.confirm('Remover "' + hb.nome + '"?', 'Remover')) { c.habilidades = c.habilidades.filter((x) => x !== hb); await flush(); paint(); sh.close(true); } } }, 'Remover') : null,
        h('button', { class: 'btn primary', onclick: async () => {
          if (!n.value.trim()) return OP.toast('Dê um nome à habilidade');
          hb.nome = n.value.trim(); hb.desc = d.value.trim();
          if (isNew) c.habilidades.push(hb);
          await flush(); paint(); sh.close(true);
        } }, 'Salvar')] });
    }

    /* ----- inventário ----- */
    const carga = () => (c.inventario || []).reduce((t, i) => t + (+i.qtd || 0) * (+i.espacos || 0), 0);
    const cargaMax = () => (fx.attr(c, 'FOR') > 0 ? 5 * fx.attr(c, 'FOR') : 2);
    function itemForm(it, isNew) {
      const f = { nome: h('input', { value: it.nome || '', placeholder: 'Nome do item' }), qtd: OP.numIn(it.qtd == null ? 1 : it.qtd), esp: OP.numIn(it.espacos || 0, { step: 0.5 }), desc: h('textarea', { placeholder: 'Descrição / observações' }, it.desc || '') };
      const sh = OP.sheet({ title: isNew ? 'Novo item' : 'Editar item', body: h('div', null, OP.field('Nome', f.nome), h('div', { class: 'grid2' }, OP.field('Quantidade', f.qtd), OP.field('Espaços (cada)', f.esp)), OP.field('Descrição', f.desc)), foot: [
        !isNew ? h('button', { class: 'btn danger', onclick: async () => { c.inventario = c.inventario.filter((x) => x !== it); await flush(); paint(); sh.close(true); } }, 'Remover') : null,
        h('button', { class: 'btn primary', onclick: async () => {
          if (!f.nome.value.trim()) return OP.toast('Dê um nome ao item');
          Object.assign(it, { nome: f.nome.value.trim(), qtd: OP.num(f.qtd.value), espacos: parseFloat(f.esp.value) || 0, desc: f.desc.value.trim() });
          if (isNew) c.inventario.push(it);
          await flush(); paint(); sh.close(true);
        } }, 'Salvar')] });
    }
    function inventario() {
      const out = [];
      const t = carga(), m = cargaMax();
      out.push(h('div', { class: 'muted sm', style: { margin: '0 2px 8px', color: t > m ? '#ff6b6b' : '' } }, 'Carga: ' + t + ' / ' + m + ' espaços' + (t > m ? ' — sobrecarregado' : '')));
      c.inventario.forEach((it) => out.push(h('button', { class: 'block hab', onclick: () => itemForm(it, false) },
        h('h4', null, (it.qtd > 1 ? it.qtd + '× ' : '') + it.nome), h('div', { class: 'muted sm' }, (it.espacos ? it.espacos + ' espaço(s)' : 'sem espaço') + (it.origem ? ' · do arsenal' : '')), it.desc ? h('p', null, it.desc) : null)));
      if (!c.inventario.length) out.push(h('div', { class: 'muted sm', style: { padding: '4px 2px' } }, 'Inventário vazio.'));
      out.push(h('div', { class: 'row', style: { marginTop: '8px' } },
        h('button', { class: 'btn small', onclick: () => OP.weaponPicker(async (w) => { c.inventario.push({ id: uid(), nome: w.nome, qtd: 1, espacos: +w.espacos || 0, desc: [w.dano && w.dano !== '—' ? 'Dano ' + w.dano : '', w.efeito || ''].filter(Boolean).join(' · '), origem: w.origem || 'arsenal' }); await flush(); paint(); }) }, '＋ Do arsenal'),
        h('button', { class: 'btn small ghost', onclick: () => itemForm({ id: uid() }, true) }, '＋ Item livre')));
      return out;
    }

    /* ----- páginas / hub ----- */
    let page = null;
    const goto = (k) => { page = k; paint(); sh.body.scrollTop = 0; };
    const pages = {
      pericias: ['Perícias', () => [skills()]],
      armas: ['Armas', () => {
        const out = [];
        c.armas.forEach((w) => out.push(weaponCard(w)));
        if (!c.armas.length) out.push(h('div', { class: 'muted sm', style: { padding: '4px 2px' } }, 'Nenhuma arma nesta ficha.'));
        out.push(h('div', { class: 'row', style: { marginTop: '8px' } },
          h('button', { class: 'btn small', onclick: () => OP.weaponPicker(async (w) => { c.armas.push(w); await flush(); paint(); }) }, '＋ Do arsenal'),
          h('button', { class: 'btn small ghost', onclick: () => { const w = OP.blankWeapon(); w.pericia = 'Luta'; editWeapon(w, true); } }, '＋ Personalizada')));
        return out;
      }],
      rituais: ['Rituais', () => {
        const out = [];
        c.rituais.forEach((r) => out.push(ritualCard(r)));
        if (!c.rituais.length) out.push(h('div', { class: 'muted sm', style: { padding: '4px 2px' } }, 'Nenhum ritual nesta ficha.'));
        out.push(h('div', { class: 'row', style: { marginTop: '8px' } },
          h('button', { class: 'btn small', onclick: () => OP.ritualPicker(async (r) => { c.rituais.push(r); await flush(); paint(); }) }, '＋ Do grimório'),
          h('button', { class: 'btn small ghost', onclick: () => OP.ritualForm(OP.blankRitual(), true, { local: true, onSave: async (o) => { c.rituais.push(o); await flush(); paint(); } }) }, '＋ Novo ritual')));
        return out;
      }],
      habilidades: ['Habilidades', () => {
        const out = [];
        c.habilidades.forEach((hb) => out.push(h('button', { class: 'block hab', onclick: () => habForm(hb, false) }, h('h4', null, hb.nome || 'Habilidade'), hb.desc ? h('p', null, hb.desc) : null)));
        if (!c.habilidades.length) out.push(h('div', { class: 'muted sm', style: { padding: '4px 2px' } }, 'Nenhuma habilidade nesta ficha.'));
        out.push(h('div', { class: 'row', style: { marginTop: '8px' } }, h('button', { class: 'btn small', onclick: () => habForm({ id: uid() }, true) }, '＋ Nova habilidade')));
        return out;
      }],
      inventario: ['Inventário', inventario],
      condicoes: ['Condições', () => {
        const out = [h('div', { class: 'muted sm', style: { margin: '0 2px 8px' } }, 'Toque para ligar ou desligar. Resumos do livro; confira os números no seu exemplar.')];
        OP.CONDICAO_CATS.forEach((cat) => {
          out.push(h('div', { class: 'k', style: { margin: '10px 2px 4px' } }, cat));
          out.push(h('div', { class: 'chips', style: { flexWrap: 'wrap' } }, OP.CONDICOES.filter((x) => x.cat === cat).map((x) => h('button', { class: 'chip' + (c.condicoes.includes(x.n) ? ' on' : ''), onclick: () => { const i = c.condicoes.indexOf(x.n); i < 0 ? c.condicoes.push(x.n) : c.condicoes.splice(i, 1); save(); paint(); } }, x.n))));
        });
        const act = OP.CONDICOES.filter((x) => c.condicoes.includes(x.n));
        if (act.length) { out.push(h('div', { class: 'sect' }, 'Ativas')); act.forEach((x) => out.push(h('div', { class: 'block hab' }, h('h4', null, x.n), h('p', null, x.e)))); }
        return out;
      }],
      progressao: ['Progressão (NEX)', () => (OP.nex ? OP.nex.panel(c, { save, flush, paint }).slice(1) : [])],
      defesas: ['Resistências e proficiências', () => {
        const out = [line('PROTEÇÃO', 'protecao'), line('RESISTÊNCIAS', 'resist', 'Ex.: balístico 5, corte 5')];
        if (!npc) out.push(line('IMUNIDADES', 'imun'), line('VULNERABILIDADES', 'vuln'));
        out.push(line('PROFICIÊNCIAS', 'prof', 'Armas simples e proteções leves'));
        if (npc) out.push(line('ITENS', 'itens'));
        return out;
      }],
      presenca: ['Presença perturbadora', () => {
        const dano = inp(c.sanDano, (v) => (c.sanDano = v), { ph: '1d6', cls: 'w1' });
        return [h('div', { class: 'block san' },
          h('div', { class: 'row', style: { alignItems: 'flex-end', flexWrap: 'nowrap' } },
            labeled('DT VONTADE', inp(c.sanDT, (v) => (c.sanDT = v), { num: true, cls: 'w1' })), labeled('DANO DE SANIDADE', dano),
            h('button', { class: 'rollbtn', style: { flex: 'none', marginBottom: '16px' }, onclick: () => c.sanDano ? OP.rollExpr('Dano de sanidade — ' + c.nome, c.sanDano) : OP.toast('Defina o dano de sanidade') }, OP.icon('d20'), 'Rolar')),
          area('Quando acontece / efeito', 'sanNota'))];
      }],
      notas: [npc ? 'Personagem e notas' : 'Anotações', () => {
        const out = [];
        if (npc) out.push(area('Aparência', 'aparencia'), area('Personalidade', 'personalidade'), area('Mania', 'mania'), area('Segredo', 'segredo'), area('Motivação', 'motivacao'));
        out.push(area(c.jogador ? 'Anotações do jogador' : 'Notas do mestre', 'notas'));
        return out;
      }]
    };
    function hub() {
      const trained = OP.SKILLS.filter(([n]) => { const k = fx.skill(c, n); return k.treino > 0 || k.outros > 0; }).length;
      const items = [['pericias', trained + ' treinada(s)'], ['armas', c.armas.length], ['rituais', c.rituais.length], ['habilidades', c.habilidades.length], ['inventario', c.inventario.length + ' · ' + carga() + '/' + cargaMax()], ['condicoes', c.condicoes.length ? c.condicoes.length + ' ativa(s)' : 'nenhuma']];
      if (npc) items.push(['progressao', c.classe ? c.classe + ' ' + c.nex : 'definir']);
      if (!npc) items.push(['presenca', c.sanDano || '—']);
      items.push(['defesas', ''], ['notas', '']);
      return h('div', { class: 'hub' }, items.map(([k, n]) => h('button', { class: 'hubbtn', onclick: () => goto(k) }, h('b', null, pages[k][0]), n !== '' ? h('small', null, String(n)) : null, h('span', { class: 'chev' }, '›'))));
    }

    /* ----- montagem ----- */
    function sections() {
      if (page && pages[page]) {
        return [h('div', { class: 'pagebar' }, h('button', { class: 'btn small ghost', onclick: () => goto(null) }, '‹ Ficha'), h('b', null, pages[page][0])), ...pages[page][1]()];
      }
      const out = [];
      const badges = npc ? [c.jogador ? (c.jogadorNome ? 'Jogador: ' + c.jogadorNome : 'Jogador') : c.profissao, c.classe, c.idade ? c.idade + ' anos' : null] : [c.vd !== '' && c.vd != null ? 'VD ' + c.vd : null, c.tipo, c.tamanho];
      out.push(h('div', { class: 'fid ' + (npc ? '' : OP.elCls(c.elemento)) },
        c.imagem ? h('div', { class: 'fimg', style: { backgroundImage: 'url("' + c.imagem + '")' } }) : null,
        h('div', null, h('div', { class: 'fn' }, c.nome), h('div', { class: 'muted sm' }, badges.filter(Boolean).join(' · ')), c.jogador && c.live ? h('div', { class: 'livedot ' + OP.live.status(c), 'data-live': c.shareId }, OP.live.label(c)) : null,
          !npc && c.elemento !== 'Nenhum' ? h('span', { class: 'badge', style: { marginTop: '4px' } }, c.elemento) : null)));

      out.push(pentagon());
      out.push(h('div', { class: 'mini' },
        npc ? labeled('NEX', inp(c.nex, (v) => (c.nex = v), { cls: 'w1' })) : labeled('VD', inp(c.vd, (v) => (c.vd = v), { num: true, cls: 'w1' })),
        npc ? labeled('PE / TURNO', inp(c.pePorTurno, (v) => (c.pePorTurno = v), { num: true, cls: 'w1' })) : null,
        labeled('DESLOCAMENTO', inp(c.desloc, (v) => (c.desloc = v), { cls: 'w2' }))));

      out.push(bar('VIDA', '#b01e22', 'pvAtual', 'pvMax'));
      if (c.sanMax > 0 || edit || npc) out.push(bar('SANIDADE', '#8a2be2', 'sanAtual', 'sanMax'));
      if (c.peMax > 0 || edit || npc) out.push(bar('ESFORÇO', '#f2c230', 'peAtual', 'peMax'));
      if (!npc && !edit && !(c.sanMax > 0) && !(c.peMax > 0)) out.push(h('div', { class: 'muted sm', style: { textAlign: 'center', marginTop: '6px' } }, 'Toque no lápis para ligar barras de Sanidade e Esforço nesta criatura.'));

      if (c.condicoes.length) out.push(h('div', { class: 'condbar' }, c.condicoes.map((n) => h('button', { class: 'cchip', onclick: () => { const x = OP.CONDICOES.find((y) => y.n === n); OP.toast(n + ': ' + (x ? x.e : ''), 4500); } }, n))));
      out.push(h('div', { class: 'defrow' }, shieldSVG(fx.defesa(c)),
        h('div', { class: 'dinfo' }, h('div', { class: 'dt' }, 'DEFESA'),
          h('div', { class: 'dform' }, '= 10 + AGI + ', labeled('Equip.', inp(c.defEquip, (v) => (c.defEquip = v === '' ? 0 : v), { num: true, repaint: true, cls: 'w0' })), ' + ', labeled('Outros.', inp(c.defOutros, (v) => (c.defOutros = v === '' ? 0 : v), { num: true, repaint: true, cls: 'w0' }))))));
      out.push(h('div', { class: 'bq' },
        labeled('BLOQUEIO', inp(c.bloqueio === '' ? '' : c.bloqueio, (v) => (c.bloqueio = v), { num: true, ph: String(fx.bonus(c, 'Fortitude')), cls: 'w0' }), 'big'),
        h('div', { class: 'lbx big' }, h('div', { class: 'vv' }, String(fx.esquiva(c))), h('small', null, 'ESQUIVA'))));

      out.push(h('div', { class: 'sect' }, 'Mais da ficha'), hub());
      if (c.jogador && OP.share) out.push(h('button', { class: 'btn primary', style: { width: '100%', marginTop: '14px' }, onclick: () => OP.share.open(c) }, 'Baixar ficha para enviar ao jogador'));
      return out;
    }
    function paint() {
      const y = sh.body.scrollTop;
      root.replaceChildren(...sections());
      sh.body.scrollTop = y;
    }

    const sh = OP.sheet({
      title: c.nome, full: true, body: root, headExtra: pencil,
      onClose: () => { flush(); if (OP.ficha.current && OP.ficha.current.id === c.id) OP.ficha.current = null; view.redraw && view.redraw(); },
      foot: [
        h('button', { class: 'btn danger', onclick: async () => { if (await OP.confirm('Excluir "' + c.nome + '"?')) { dead = true; clearTimeout(t); await OP.remove(store, c.id); sh.close(true); OP.toast('Ficha excluída'); } } }, 'Excluir'),
        h('button', { class: 'btn', onclick: async () => { await flush(); const n = JSON.parse(JSON.stringify(c)); n.id = uid(); n.nome += ' (cópia)'; if (n.jogador) { n.shareId = uid(); delete n.live; } n.pvAtual = n.pvMax; (n.armas || []).forEach((x) => (x.id = uid())); (n.rituais || []).forEach((x) => (x.id = uid())); await OP.save(store, n); sh.close(true); OP.toast('Ficha duplicada'); } }, 'Duplicar'),
        h('button', { class: 'btn primary', onclick: () => view.form(c, false, () => { sh.setTitle(c.nome); paint(); save(); }) }, 'Identidade')
      ]
    });
    paint();
    OP.ficha.current = { id: c.id, paint };
  }

  OP.ficha = { open, current: null };
})();
