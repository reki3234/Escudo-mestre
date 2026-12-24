/* Grimório de rituais — estrutura segue o livro de regras de Ordem Paranormal */
(function () {
  const { h, uid } = OP;
  const st = { q: '', el: '', circ: '', fav: false };
  const PE = { 1: 1, 2: 3, 3: 6, 4: 10 };
  const EXEC = ['Padrão', 'Movimento', 'Completa', 'Livre', 'Reação', '1 minuto', '1 hora', '1 dia'];
  const ALC = ['Pessoal', 'Toque', 'Curto', 'Médio', 'Longo', 'Extremo', 'Ilimitado'];
  const DUR = ['Instantânea', 'Cena', 'Sustentada', '1 rodada', '1 dia', 'Permanente', 'Veja texto'];
  const RES = ['Nenhuma', 'Vontade anula', 'Vontade parcial', 'Fortitude anula', 'Fortitude parcial', 'Reflexos anula', 'Reflexos parcial'];
  const ALVOT = ['Alvo', 'Área', 'Efeito'];

  const blank = () => ({
    id: uid(), nome: '', circulo: 1, elemento: 'Conhecimento', pe: 1, execucao: 'Padrão', alcance: 'Curto', alvoTipo: 'Alvo', alvo: '',
    duracao: 'Cena', resistencia: 'Nenhuma', descricao: '', discente: { pe: 2, req: '', texto: '' }, verdadeiro: { pe: 5, req: '', texto: '' },
    fonte: '', fav: false, criado: Date.now()
  });

  function card(r) {
    const star = h('button', { class: 'star' + (r.fav ? ' on' : ''), 'aria-label': 'Preparado' }, r.fav ? '★' : '☆');
    star.onclick = async (e) => {
      e.stopPropagation();
      r.fav = !r.fav;
      await OP.save('rituals', r);
      star.classList.toggle('on', r.fav);
      star.textContent = r.fav ? '★' : '☆';
      if (st.fav) OP.views.rituals.redraw();
    };
    return h(
      'div', { class: 'card ' + OP.elCls(r.elemento), role: 'button', tabindex: '0', onclick: () => detail(r.id), style: { cursor: 'pointer' } },
      h('div', { class: 'sg' }, r.imagem ? h('img', { src: r.imagem, alt: '' }) : OP.sigil(r, 50), h('span', { class: 'sg-n' }, r.circulo + 'º')),
      h('div', { class: 'main' },
        h('h3', null, r.nome || '(sem nome)'),
        h('div', { class: 'meta' }, [r.elemento, r.execucao, r.alcance, r.duracao].filter(Boolean).join(' · ')),
        h('div', { class: 'stats' }, h('span', { class: 'stat pe' }, h('small', null, 'PE'), h('b', null, r.pe)), r.resistencia && r.resistencia !== 'Nenhuma' ? h('span', { class: 'badge' }, r.resistencia) : null)),
      star
    );
  }

  function render(root) {
    const list = h('div', { class: 'list' });
    const count = h('div', { class: 'count' });
    const draw = () => {
      const q = OP.norm(st.q);
      const arr = OP.data.rituals
        .filter((r) => (!st.el || r.elemento === st.el) && (!st.circ || String(r.circulo) === st.circ) && (!st.fav || r.fav) && (!q || OP.norm([r.nome, r.descricao, r.alvo, r.elemento].join(' ')).includes(q)))
        .sort((a, b) => a.circulo - b.circulo || a.nome.localeCompare(b.nome, 'pt'));
      count.textContent = arr.length + ' de ' + OP.data.rituals.length + ' rituais';
      list.replaceChildren(...(arr.length ? arr.map(card) : [OP.data.rituals.length ? OP.empty('book', 'Nada encontrado', 'Ajuste a busca ou os filtros.') : OP.empty('book', 'Grimório vazio', 'Toque em ＋ para anotar um ritual.')]));
    };
    const favChip = h('button', { class: 'chip' + (st.fav ? ' on' : '') }, '★ Preparados');
    favChip.onclick = () => { st.fav = !st.fav; favChip.classList.toggle('on', st.fav); draw(); };
    const tb = h('div', { class: 'toolbar' },
      OP.searchBar('Buscar ritual…', st.q, (v) => ((st.q = v), draw())),
      OP.chips([['', 'Todos'], ...OP.ELEMENTS], st.el, (v) => ((st.el = v), draw()), true),
      h('div', { class: 'chips' }, favChip),
      OP.chips([['', 'Todos os círculos'], ['1', '1º'], ['2', '2º'], ['3', '3º'], ['4', '4º']], st.circ, (v) => ((st.circ = v), draw()))
    );
    root.append(tb, count, list, h('button', { class: 'fab', 'aria-label': 'Novo ritual', onclick: () => form(blank(), true) }, '＋'));
    draw();
    OP.views.rituals.redraw = draw;
  }

  function line(k, v) {
    return v ? h('dl', { class: 'kv', style: { margin: 0 } }, h('dt', null, k), h('dd', null, v)) : null;
  }

  function ritualBody(r) {
    const up = (label, u) =>
      u && (u.texto || u.req)
        ? h('div', { class: 'up-box' }, h('div', null, h('b', null, label + ' (+' + u.pe + ' PE)')), u.req ? h('div', { class: 'muted sm' }, 'Requer: ' + u.req) : null, u.texto ? h('div', { style: { whiteSpace: 'pre-wrap', marginTop: '4px' } }, u.texto) : null)
        : null;
    const body = h('div', { class: OP.elCls(r.elemento) },
      h('div', { class: 'sg-banner' }, r.imagem ? h('img', { src: r.imagem, alt: '' }) : OP.sigil(r, 150)),
      h('div', { class: 'ritual-head' },
        h('div', { class: 'circle-n', style: { width: '60px', height: '60px', fontSize: '24px' } }, r.circulo + 'º'),
        h('div', null, h('h2', { style: { fontSize: '24px' } }, r.nome), h('div', { style: { marginTop: '4px' } }, h('span', { class: 'badge' }, r.elemento), ' ', h('span', { class: 'stat pe' }, h('small', null, 'PE'), h('b', null, r.pe))))),
      line('Execução', r.execucao), line('Alcance', r.alcance), line(r.alvoTipo || 'Alvo', r.alvo), line('Duração', r.duracao), line('Resistência', r.resistencia && r.resistencia !== 'Nenhuma' ? r.resistencia : ''),
      h('div', { class: 'sect', style: { color: 'var(--ec)' } }, 'Descrição'),
      h('div', { style: { whiteSpace: 'pre-wrap', color: '#d8d2c6' } }, r.descricao || '—'),
      up('Discente', r.discente), up('Verdadeiro', r.verdadeiro),
      r.fonte ? h('div', { class: 'muted sm', style: { marginTop: '16px' } }, 'Fonte: ' + r.fonte) : null
    );
    return body;
  }
  OP.ritualBody = ritualBody;

  function detail(id) {
    const r = OP.data.rituals.find((x) => x.id === id);
    if (!r) return;
    const body = ritualBody(r);
    const sh = OP.sheet({
      title: 'Ritual', body, onClose: () => OP.views.rituals.redraw && OP.views.rituals.redraw(),
      foot: [
        h('button', { class: 'btn danger', onclick: async () => { if (await OP.confirm('Excluir o ritual "' + r.nome + '"?')) { await OP.remove('rituals', r.id); sh.close(true); OP.toast('Ritual excluído'); } } }, 'Excluir'),
        h('button', { class: 'btn', onclick: async () => { const n = JSON.parse(JSON.stringify(r)); n.id = uid(); n.nome += ' (cópia)'; n.fav = false; await OP.save('rituals', n); sh.close(true); OP.toast('Duplicado'); } }, 'Duplicar'),
        h('button', { class: 'btn primary', onclick: () => { sh.close(true); form(r, false); } }, 'Editar')
      ]
    });
  }

  /* opts.local: cópia dentro de uma ficha (não altera o grimório). opts.onSave(out), opts.onDelete() */
  function form(r, isNew, opts) {
    opts = opts || {};
    let peTouched = !isNew;
    const f = {
      nome: h('input', { value: r.nome, placeholder: 'Ex.: Cicatrização' }),
      circ: OP.sel([['1', '1º círculo'], ['2', '2º círculo'], ['3', '3º círculo'], ['4', '4º círculo']], String(r.circulo)),
      el: OP.sel(OP.ELEMENTS, r.elemento),
      pe: OP.numIn(r.pe),
      exec: OP.combo(EXEC, r.execucao), alc: OP.combo(ALC, r.alcance),
      alvoTipo: OP.sel(ALVOT, r.alvoTipo || 'Alvo'), alvo: h('input', { value: r.alvo, placeholder: 'Ex.: 1 ser, 1 objeto, cone de 6m' }),
      dur: OP.combo(DUR, r.duracao), res: OP.combo(RES, r.resistencia),
      desc: h('textarea', { style: { minHeight: '150px' }, placeholder: 'Texto do ritual…' }, r.descricao),
      dPe: OP.numIn(r.discente.pe), dReq: h('input', { value: r.discente.req, placeholder: 'Ex.: 2º círculo' }), dTxt: h('textarea', { style: { minHeight: '70px' } }, r.discente.texto),
      vPe: OP.numIn(r.verdadeiro.pe), vReq: h('input', { value: r.verdadeiro.req, placeholder: 'Ex.: 3º círculo e Afinidade' }), vTxt: h('textarea', { style: { minHeight: '70px' } }, r.verdadeiro.texto),
      fonte: h('input', { value: r.fonte, placeholder: 'Ex.: Livro de Regras, pág. 120 / homebrew' })
    };
    let img = r.imagem || '';
    const prev = h('div', { class: 'sg-banner sm' });
    const setPrev = () => { prev.className = 'sg-banner sm ' + OP.elCls(f.el.value); prev.replaceChildren(img ? h('img', { src: img, alt: '' }) : OP.sigil({ nome: f.nome.value || r.nome, elemento: f.el.value, circulo: +f.circ.value }, 90)); };
    setPrev();
    f.el.addEventListener('change', setPrev); f.circ.addEventListener('change', setPrev);
    f.pe.oninput = () => (peTouched = true);
    f.circ.onchange = () => { if (!peTouched) f.pe.value = PE[f.circ.value]; };
    const body = h('div', null,
      opts.local ? h('div', { class: 'block', style: { marginTop: '6px' } }, h('p', { style: { margin: 0 } }, 'Esta é uma cópia só desta ficha. Mudar aqui não altera o grimório.')) : null,
      OP.field('Nome do ritual', f.nome),
      prev, h('div', { class: 'row', style: { margin: '6px 0 10px' } },
        h('button', { class: 'btn small', type: 'button', onclick: async () => { const [fl] = await OP.pickFiles('image/*'); if (fl) { try { img = await OP.imgToData(fl); setPrev(); } catch (e) { OP.toast('Não consegui ler essa imagem'); } } } }, 'Usar minha imagem'),
        h('button', { class: 'btn small ghost', type: 'button', onclick: () => { img = ''; setPrev(); } }, 'Voltar ao sigilo')),
      h('div', { class: 'grid2' }, OP.field('Círculo', f.circ), OP.field('Elemento', f.el)),
      OP.field('Custo em PE (padrão do círculo: 1 / 3 / 6 / 10)', f.pe),
      h('div', { class: 'grid2' }, OP.field('Execução', f.exec), OP.field('Alcance', f.alc)),
      h('div', { class: 'grid2' }, OP.field('Tipo', f.alvoTipo), OP.field('Alvo / área / efeito', f.alvo)),
      h('div', { class: 'grid2' }, OP.field('Duração', f.dur), OP.field('Resistência', f.res)),
      OP.field('Descrição', f.desc),
      h('div', { class: 'sect' }, 'Discente'),
      h('div', { class: 'grid2' }, OP.field('Custo extra (+PE)', f.dPe), OP.field('Requisito', f.dReq)), OP.field('Efeito', f.dTxt),
      h('div', { class: 'sect' }, 'Verdadeiro'),
      h('div', { class: 'grid2' }, OP.field('Custo extra (+PE)', f.vPe), OP.field('Requisito', f.vReq)), OP.field('Efeito', f.vTxt),
      h('div', { class: 'sect' }, 'Outros'), OP.field('Fonte / observações', f.fonte)
    );
    const sh = OP.sheet({
      title: isNew ? 'Novo ritual' : opts.local ? 'Editar ritual da ficha' : 'Editar ritual', body,
      foot: [
        h('button', { class: 'btn', onclick: () => sh.close(true) }, 'Cancelar'),
        opts.local && !isNew && opts.onDelete ? h('button', { class: 'btn danger', onclick: async () => { if (await OP.confirm('Remover "' + r.nome + '" desta ficha?', 'Remover')) { await opts.onDelete(); sh.close(true); } } }, 'Remover') : null,
        h('button', { class: 'btn primary', onclick: async () => {
          const nome = f.nome.value.trim();
          if (!nome) return OP.toast('Dê um nome ao ritual');
          const out = Object.assign({}, r, {
            nome, circulo: +f.circ.value, elemento: f.el.value, pe: OP.num(f.pe.value, PE[f.circ.value]), execucao: f.exec.get().trim(), alcance: f.alc.get().trim(),
            alvoTipo: f.alvoTipo.value, alvo: f.alvo.value.trim(), duracao: f.dur.get().trim(), resistencia: f.res.get().trim(), descricao: f.desc.value.trim(),
            discente: { pe: OP.num(f.dPe.value), req: f.dReq.value.trim(), texto: f.dTxt.value.trim() },
            verdadeiro: { pe: OP.num(f.vPe.value), req: f.vReq.value.trim(), texto: f.vTxt.value.trim() }, fonte: f.fonte.value.trim(), imagem: img
          });
          if (opts.onSave) { await opts.onSave(out); sh.close(true); return; }
          await OP.save('rituals', out);
          sh.close(true);
          OP.toast(isNew ? 'Ritual anotado no grimório' : 'Alterações salvas');
          OP.views.rituals.redraw && OP.views.rituals.redraw();
          if (!isNew) detail(out.id);
        } }, 'Salvar')
      ]
    });
  }

  OP.ritualForm = form;
  OP.blankRitual = blank;
  OP.seedRituals = async function () {
    const have = new Set(OP.data.rituals.map((r) => r.id));
    const add = (window.OP_RITUAIS || []).map((r) => Object.assign({ fav: false, criado: Date.now() }, r, { id: 'livro-' + OP.norm(r.nome).replace(/[^a-z0-9]+/g, '-') })).filter((r) => !have.has(r.id));
    for (const r of add) await OP.save('rituals', r);
    return add.length;
  };
  OP.ritualPicker = function (onPick) {
    const s = { q: '', el: '' };
    const list = h('div', { class: 'list', style: { marginTop: '10px' } });
    const draw = () => {
      const q = OP.norm(s.q);
      const arr = OP.data.rituals.filter((r) => (!s.el || r.elemento === s.el) && (!q || OP.norm(r.nome + ' ' + r.descricao).includes(q))).sort((a, b) => a.circulo - b.circulo || a.nome.localeCompare(b.nome, 'pt'));
      list.replaceChildren(...(arr.length ? arr.map((r) => h('button', { class: 'card ' + OP.elCls(r.elemento), style: { padding: '10px 12px' }, onclick: () => {
        const c = JSON.parse(JSON.stringify(r)); c.id = uid(); c.origem = r.id; c.fav = false;
        onPick(c); OP.toast(r.nome + ' adicionado à ficha');
      } },
        h('div', { class: 'circle-n', style: { width: '38px', height: '38px', fontSize: '16px' } }, r.circulo + 'º'),
        h('div', { class: 'main' }, h('h3', { style: { fontSize: '16px' } }, r.nome), h('div', { class: 'meta', style: { margin: 0 } }, r.elemento + ' · ' + r.pe + ' PE')),
        h('span', { style: { color: 'var(--blood2)', fontSize: '22px', position: 'relative', zIndex: 1 } }, '＋'))) : [OP.empty('book', OP.data.rituals.length ? 'Nada encontrado' : 'Grimório vazio', OP.data.rituals.length ? '' : 'Cadastre rituais na aba Grimório para puxá-los aqui.')]));
    };
    draw();
    OP.sheet({ title: 'Adicionar do grimório', body: h('div', null, OP.searchBar('Buscar ritual…', '', (v) => ((s.q = v), draw())), OP.chips([['', 'Todos'], ...OP.ELEMENTS], '', (v) => ((s.el = v), draw()), true), list) });
  };

  OP.views.rituals = { title: 'Grimório', sub: 'Rituais paranormais', render, detail };
})();
