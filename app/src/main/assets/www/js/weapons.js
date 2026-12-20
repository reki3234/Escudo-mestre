/* Catálogo de armas e itens de combate */
(function () {
  const { h, uid } = OP;
  const GRUPOS = ['Corpo a Corpo', 'Disparo', 'Fogo', 'Explosivo', 'Especial'];
  const GNAME = { 'Corpo a Corpo': 'Corpo a corpo', Disparo: 'Disparo', Fogo: 'Arma de fogo', Explosivo: 'Explosivos', Especial: 'Especiais' };
  const st = { q: '', g: '', pack: false };
  let atkBonus = 0;

  const blank = () => ({
    id: uid(), nome: '', grupo: 'Corpo a Corpo', prof: 'Simples', empunhadura: 'Uma mão', dano: '1d6', danoAlt: '', critMargem: 20, critMult: 2,
    tipoDano: 'Impacto', alcance: '—', categoria: '0', espacos: 1, municao: '', efeito: '', mochila: false
  });

  OP.seedWeapons = async function (onlyMissing) {
    const have = new Set(OP.data.weapons.map((w) => w.nome));
    const add = (window.OP_WEAPONS || []).filter((w) => !have.has(w.nome)).map((w) => Object.assign({ id: uid(), mochila: false }, w));
    for (const w of add) await OP.save('weapons', w);
    return add.length;
  };

  const critTxt = (w) => (w.critMult ? (w.critMargem < 20 ? w.critMargem + '/' : '') + '×' + w.critMult : '—');

  function card(w) {
    const bag = h('button', { class: 'star' + (w.mochila ? ' on' : ''), 'aria-label': 'Na mochila' }, w.mochila ? '★' : '☆');
    bag.onclick = async (e) => {
      e.stopPropagation();
      w.mochila = !w.mochila;
      await OP.save('weapons', w);
      bag.classList.toggle('on', w.mochila);
      bag.textContent = w.mochila ? '★' : '☆';
      if (st.pack) OP.views.weapons.redraw();
    };
    const hasDmg = w.dano && /\d/.test(w.dano) && OP.dice.parse(w.dano);
    return h(
      'div', { class: 'card', role: 'button', tabindex: '0', style: { cursor: 'pointer', borderLeftColor: w.grupo === 'Explosivo' ? '#e2873a' : w.grupo === 'Especial' ? '#5fb3c4' : 'var(--blood2)', '--ec': w.grupo === 'Explosivo' ? '#e2873a' : w.grupo === 'Especial' ? '#5fb3c4' : '#e23743' }, onclick: () => detail(w.id) },
      h('div', { class: 'main' },
        h('h3', null, w.nome, w.casa ? h('span', { class: 'muted sm' }, '  · regra da casa') : null),
        h('div', { class: 'meta' }, [GNAME[w.grupo], w.prof !== '—' ? w.prof : null, w.empunhadura !== '—' ? w.empunhadura : null, w.alcance !== '—' ? w.alcance : null].filter(Boolean).join(' · ')),
        h('div', { class: 'stats' },
          w.dano && w.dano !== '—' ? h('span', { class: 'stat pv' }, h('small', null, 'DANO'), h('b', null, w.dano)) : null,
          w.critMult ? h('span', { class: 'stat def' }, h('small', null, 'CRÍT'), h('b', null, critTxt(w))) : null,
          w.tipoDano && w.tipoDano !== '—' ? h('span', { class: 'badge', style: { alignSelf: 'center' } }, w.tipoDano) : null,
          h('span', { class: 'stat pe' }, h('small', null, 'CAT'), h('b', null, w.categoria)))),
      bag
    );
  }

  function render(root) {
    const list = h('div', { class: 'list' });
    const count = h('div', { class: 'count' });
    const draw = () => {
      const q = OP.norm(st.q);
      const arr = OP.data.weapons
        .filter((w) => (!st.g || w.grupo === st.g) && (!st.pack || w.mochila) && (!q || OP.norm([w.nome, w.tipoDano, w.prof, w.efeito, w.grupo].join(' ')).includes(q)))
        .sort((a, b) => GRUPOS.indexOf(a.grupo) - GRUPOS.indexOf(b.grupo) || String(a.categoria).localeCompare(String(b.categoria)) || a.nome.localeCompare(b.nome, 'pt'));
      count.textContent = arr.length + ' de ' + OP.data.weapons.length + ' itens';
      const kids = [];
      let last = '';
      arr.forEach((w) => {
        if (w.grupo !== last) { last = w.grupo; if (!st.g) kids.push(h('div', { class: 'sect', style: { margin: '14px 0 0' } }, GNAME[w.grupo] || w.grupo)); }
        kids.push(card(w));
      });
      list.replaceChildren(...(kids.length ? kids : [OP.empty('aim', 'Nada encontrado', st.pack ? 'Marque armas com ☆ para montar a mochila.' : 'Ajuste a busca ou os filtros.')]));
    };
    const packChip = h('button', { class: 'chip' + (st.pack ? ' on' : '') }, '★ Mochila');
    packChip.onclick = () => { st.pack = !st.pack; packChip.classList.toggle('on', st.pack); draw(); };
    const bonus = h('input', { class: 'input', type: 'number', inputmode: 'numeric', value: atkBonus, style: { width: '74px', padding: '6px 8px', textAlign: 'center', fontFamily: 'var(--mono)' } });
    bonus.oninput = () => (atkBonus = OP.num(bonus.value));
    const tb = h('div', { class: 'toolbar' },
      OP.searchBar('Buscar arma, tipo de dano…', st.q, (v) => ((st.q = v), draw())),
      OP.chips([['', 'Todas'], ...GRUPOS.map((g) => [g, GNAME[g]])], st.g, (v) => ((st.g = v), draw())),
      h('div', { class: 'chips', style: { alignItems: 'center' } }, packChip, h('span', { class: 'muted sm', style: { margin: '0 4px 0 auto', flex: 'none' } }, 'Bônus de ataque'), bonus)
    );
    root.append(tb, count, list, h('button', { class: 'fab', 'aria-label': 'Nova arma', onclick: () => form(blank(), true) }, '＋'));
    draw();
    OP.views.weapons.redraw = draw;
  }

  function dl(k, v) {
    return v !== '' && v != null && v !== '—' ? h('dl', { class: 'kv', style: { margin: 0 } }, h('dt', null, k), h('dd', null, String(v))) : null;
  }

  function detail(id) {
    const w = OP.data.weapons.find((x) => x.id === id);
    if (!w) return;
    const canAtk = w.critMult > 0 || (w.grupo !== 'Explosivo' && w.grupo !== 'Especial');
    const dmgOk = w.dano && OP.dice.parse(w.dano);
    const body = h('div', null,
      h('h2', { style: { fontSize: '26px', margin: '4px 0 2px' } }, w.nome),
      h('div', { class: 'muted sm' }, [GNAME[w.grupo], w.casa ? 'regra da casa' : null].filter(Boolean).join(' · ')),
      h('div', { class: 'dgrid' },
        h('div', { class: 'big pv' }, h('small', null, 'DANO'), h('b', { style: { fontSize: '22px' } }, w.dano || '—')),
        h('div', { class: 'big def' }, h('small', null, 'CRÍTICO'), h('b', { style: { fontSize: '22px' } }, critTxt(w))),
        h('div', { class: 'big' }, h('small', null, 'CATEGORIA'), h('b', { style: { fontSize: '22px' } }, w.categoria))),
      (canAtk && w.critMult) || dmgOk
        ? h('div', { class: 'row', style: { margin: '4px 0 10px' } },
            w.critMult ? h('button', { class: 'btn', onclick: () => OP.attackRoll('Ataque — ' + w.nome, atkBonus, w.critMargem) }, OP.icon('d20'), 'Atacar') : null,
            dmgOk ? h('button', { class: 'btn primary', onclick: () => OP.rollExpr('Dano — ' + w.nome, w.dano) }, 'Dano ' + w.dano) : null,
            dmgOk && w.critMult ? h('button', { class: 'btn danger', onclick: () => OP.rollExpr('Dano — ' + w.nome, w.dano, w.critMult) }, 'Crítico ×' + w.critMult) : null)
        : null,
      w.danoAlt ? h('div', { class: 'muted sm', style: { marginBottom: '6px' } }, 'Dano alternativo: ' + w.danoAlt) : null,
      dl('Tipo de dano', w.tipoDano), dl('Proficiência', w.prof), dl('Empunhadura', w.empunhadura), dl('Alcance', w.alcance), dl('Espaços', w.espacos), dl('Munição', w.municao),
      w.efeito ? h('div', { class: 'block', style: { marginTop: '12px' } }, h('h4', null, 'Efeito / notas'), h('p', null, w.efeito)) : null,
      w.critMult ? h('div', { class: 'muted sm', style: { marginTop: '12px' } }, 'No crítico, o botão multiplica apenas os dados de dano (bônus fixos não são multiplicados).') : null
    );
    const sh = OP.sheet({
      title: 'Arma / item', body, onClose: () => OP.views.weapons.redraw && OP.views.weapons.redraw(),
      foot: [
        h('button', { class: 'btn danger', onclick: async () => { if (await OP.confirm('Excluir "' + w.nome + '"?')) { await OP.remove('weapons', w.id); sh.close(true); OP.toast('Excluída'); } } }, 'Excluir'),
        h('button', { class: 'btn', onclick: async () => { const n = JSON.parse(JSON.stringify(w)); n.id = uid(); n.nome += ' (cópia)'; delete n.casa; await OP.save('weapons', n); sh.close(true); OP.toast('Duplicada'); } }, 'Duplicar'),
        h('button', { class: 'btn primary', onclick: () => { sh.close(true); form(w, false); } }, 'Editar')
      ]
    });
  }

  /* opts.local: edita uma CÓPIA dentro de uma ficha (não mexe no catálogo). opts.onSave(out), opts.onDelete() */
  function form(w, isNew, opts) {
    opts = opts || {};
    const local = !!opts.local;
    const f = {
      nome: h('input', { value: w.nome, placeholder: 'Ex.: Machado de bombeiro' }),
      grupo: OP.sel(GRUPOS.map((g) => [g, GNAME[g]]), w.grupo),
      prof: OP.sel(['Simples', 'Tática', 'Pesada', 'Especial', '—'], w.prof),
      emp: OP.sel(['Leve', 'Uma mão', 'Duas mãos', '—'], w.empunhadura),
      dano: h('input', { value: w.dano, placeholder: '1d8  (ou 2d6+2)' }),
      danoAlt: h('input', { value: w.danoAlt }),
      cm: OP.numIn(w.critMargem), cx: OP.numIn(w.critMult),
      tipo: OP.combo(['Balístico', 'Corte', 'Impacto', 'Perfuração', 'Fogo', 'Eletricidade', 'Químico', 'Mental', 'Sangue', 'Morte', 'Conhecimento', 'Energia', 'Medo'], w.tipoDano),
      alc: OP.sel(['—', 'Adjacente', 'Curto', 'Médio', 'Longo', 'Extremo'], w.alcance),
      cat: OP.sel(['0', 'I', 'II', 'III', 'IV'], String(w.categoria)),
      esp: OP.numIn(w.espacos), mun: h('input', { value: w.municao, placeholder: 'Ex.: Balas curtas' }),
      ef: h('textarea', { style: { minHeight: '110px' }, placeholder: 'Regras especiais, propriedades, maldições, modificações…' }, w.efeito),
      pericia: OP.sel([['', 'Sem perícia (só bônus fixo)'], ['Luta', 'Luta (FOR)'], ['Pontaria', 'Pontaria (AGI)']], w.pericia || ''),
      bAtq: OP.numIn(w.bonusAtq || 0), bDano: OP.numIn(w.bonusDano || 0)
    };
    const body = h('div', null,
      local ? h('div', { class: 'block', style: { marginTop: '6px' } }, h('p', { style: { margin: 0 } }, 'Esta é uma cópia só desta ficha. Mudar aqui não altera o catálogo de armas.')) : null,
      OP.field('Nome', f.nome),
      h('div', { class: 'grid2' }, OP.field('Grupo', f.grupo), OP.field('Categoria', f.cat)),
      h('div', { class: 'grid2' }, OP.field('Proficiência', f.prof), OP.field('Empunhadura', f.emp)),
      h('div', { class: 'grid2' }, OP.field('Dano', f.dano), OP.field('Dano alternativo', f.danoAlt)),
      h('div', { class: 'grid2' }, OP.field('Margem de ameaça (ex.: 19)', f.cm), OP.field('Multiplicador (ex.: 2)', f.cx)),
      h('div', { class: 'grid2' }, OP.field('Tipo de dano', f.tipo), OP.field('Alcance', f.alc)),
      h('div', { class: 'grid2' }, OP.field('Espaços', f.esp), OP.field('Munição', f.mun)),
      local ? [
        h('div', { class: 'sect' }, 'Nesta ficha'),
        OP.field('Perícia usada no ataque', f.pericia),
        h('div', { class: 'grid2' }, OP.field('Bônus de ataque', f.bAtq), OP.field('Bônus de dano', f.bDano))
      ] : null,
      OP.field('Efeito / notas', f.ef),
      h('div', { class: 'muted sm', style: { marginTop: '10px' } }, 'Deixe margem e multiplicador em 0 para itens sem crítico (granadas, sprays…).')
    );
    const orig = local && w.origem ? OP.data.weapons.find((x) => x.id === w.origem) : null;
    const sh = OP.sheet({
      title: isNew ? 'Nova arma / item' : local ? 'Editar arma da ficha' : 'Editar', body,
      foot: [
        h('button', { class: 'btn', onclick: () => sh.close(true) }, 'Cancelar'),
        orig ? h('button', { class: 'btn', onclick: async () => {
          if (!(await OP.confirm('Voltar esta arma aos valores do catálogo?', 'Restaurar', false))) return;
          const keep = { id: w.id, origem: w.origem, pericia: w.pericia, bonusAtq: w.bonusAtq, bonusDano: w.bonusDano };
          const out = Object.assign({}, JSON.parse(JSON.stringify(orig)), keep); delete out.mochila;
          await opts.onSave(out); sh.close(true);
        } }, 'Restaurar') : null,
        local && !isNew && opts.onDelete ? h('button', { class: 'btn danger', onclick: async () => { if (await OP.confirm('Remover "' + w.nome + '" desta ficha?', 'Remover')) { await opts.onDelete(); sh.close(true); } } }, 'Remover') : null,
        h('button', { class: 'btn primary', onclick: async () => {
          const nome = f.nome.value.trim();
          if (!nome) return OP.toast('Dê um nome à arma');
          const dano = f.dano.value.trim();
          if (dano && /\d/.test(dano) && !OP.dice.parse(dano) && dano !== '—') OP.toast('Aviso: "' + dano + '" não é uma rolagem válida (ex.: 2d6+1)');
          const out = Object.assign({}, w, {
            nome, grupo: f.grupo.value, prof: f.prof.value, empunhadura: f.emp.value, dano: dano || '—', danoAlt: f.danoAlt.value.trim(),
            critMargem: OP.num(f.cm.value, 20), critMult: OP.num(f.cx.value, 0), tipoDano: f.tipo.get().trim() || '—', alcance: f.alc.value,
            categoria: f.cat.value, espacos: OP.num(f.esp.value, 1), municao: f.mun.value.trim(), efeito: f.ef.value.trim()
          });
          if (local) Object.assign(out, { pericia: f.pericia.value, bonusAtq: OP.num(f.bAtq.value), bonusDano: OP.num(f.bDano.value) });
          if (opts.onSave) { await opts.onSave(out); sh.close(true); return; }
          await OP.save('weapons', out);
          sh.close(true);
          OP.toast(isNew ? 'Adicionada ao catálogo' : 'Alterações salvas');
          OP.views.weapons.redraw && OP.views.weapons.redraw();
          if (!isNew) detail(out.id);
        } }, 'Salvar')
      ]
    });
  }
  OP.weaponForm = form;
  OP.blankWeapon = blank;

  /* seletor: escolhe do catálogo e devolve uma CÓPIA (onPick(copia)) */
  OP.weaponPicker = function (onPick) {
    const s = { q: '', g: '' };
    const list = h('div', { class: 'list', style: { marginTop: '10px' } });
    let added = 0;
    const draw = () => {
      const q = OP.norm(s.q);
      const arr = OP.data.weapons.filter((w) => (!s.g || w.grupo === s.g) && (!q || OP.norm(w.nome + ' ' + w.tipoDano + ' ' + w.grupo).includes(q)))
        .sort((a, b) => GRUPOS.indexOf(a.grupo) - GRUPOS.indexOf(b.grupo) || a.nome.localeCompare(b.nome, 'pt'));
      list.replaceChildren(...(arr.length ? arr.map((w) => h('button', { class: 'card', style: { '--ec': '#e23743', padding: '10px 12px' }, onclick: () => {
        const c = JSON.parse(JSON.stringify(w));
        Object.assign(c, { id: uid(), origem: w.id, pericia: w.grupo === 'Corpo a Corpo' ? 'Luta' : (w.grupo === 'Disparo' || w.grupo === 'Fogo') ? 'Pontaria' : '', bonusAtq: 0, bonusDano: 0 });
        delete c.mochila; delete c.casa;
        onPick(c); added++; OP.toast(w.nome + ' adicionada à ficha');
      } },
        h('div', { class: 'main' }, h('h3', { style: { fontSize: '16px' } }, w.nome), h('div', { class: 'meta', style: { margin: 0 } }, [GNAME[w.grupo], w.dano !== '—' ? w.dano : null, w.critMult ? 'crít ' + critTxt(w) : null, w.tipoDano !== '—' ? w.tipoDano : null].filter(Boolean).join(' · '))),
        h('span', { style: { color: 'var(--blood2)', fontSize: '22px', position: 'relative', zIndex: 1 } }, '＋'))) : [OP.empty('aim', 'Nada encontrado', '')]));
    };
    const body = h('div', null, OP.searchBar('Buscar no catálogo…', '', (v) => ((s.q = v), draw())), OP.chips([['', 'Todas'], ...GRUPOS.map((g) => [g, GNAME[g]])], '', (v) => ((s.g = v), draw())), list);
    draw();
    OP.sheet({ title: 'Adicionar do catálogo', body });
  };

  OP.views.weapons = { title: 'Arsenal', sub: 'Armas & equipamento', render, detail };
})();
