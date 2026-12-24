/* Aplicativo: navegação, dados rápidos, configurações/backup, inicialização */
(function () {
  const { h, $ } = OP;
  const TABS = [
    ['bestiary', 'Bestiário', 'skull'],
    ['rituals', 'Grimório', 'book'],
    ['sounds', 'Sons', 'sound'],
    ['npcs', 'NPCs', 'user'],
    ['players', 'Jogadores', 'team'],
    ['tabletop', 'Tabletop', 'map'],
    ['weapons', 'Arsenal', 'aim']
  ];
  let cur = 'bestiary';

  function nav(name) {
    cur = name;
    const v = OP.views[name];
    $('#ttl').textContent = v.title;
    $('#sub').textContent = v.sub;
    $('#tabs').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.t === name));
    const root = $('#view');
    root.className = ''; document.body.classList.remove('tt-on');
    root.replaceChildren();
    root.scrollTop = 0;
    v.render(root);
    OP.meta.set('lastTab', name);
  }
  OP.nav = nav;

  /* ---------- dados rápidos ---------- */
  function diceSheet() {
    const qtd = OP.numIn(1, { min: 1, max: 20 });
    const mod = OP.numIn(0);
    const expr = h('input', { class: 'input', placeholder: 'Ex.: 2d6+3 ou 1d8+1d4+2', autocomplete: 'off', onkeydown: (e) => e.key === 'Enter' && go() });
    const logEl = h('div', { class: 'log' });
    const paintLog = () => logEl.replaceChildren(...OP.rollLog.slice(0, 8).map((l) => h('div', null, h('span', null, l.t), h('b', null, l.v))));
    const mk = (f) => h('button', { onclick: () => { const n = Math.max(1, OP.num(qtd.value, 1)); const m = OP.num(mod.value); OP.rollExpr(n + 'd' + f + (m ? (m > 0 ? '+' : '') + m : ''), n + 'd' + f + (m ? (m > 0 ? '+' : '') + m : '')); paintLog(); } }, 'd' + f);
    const attr = OP.sel([['0', 'Atributo 0 (2d20, pior)'], ['1', 'Atributo 1'], ['2', 'Atributo 2'], ['3', 'Atributo 3'], ['4', 'Atributo 4'], ['5', 'Atributo 5']], '2');
    const bonus = OP.numIn(0);
    const body = h('div', null,
      h('div', { class: 'grid2' }, OP.field('Quantidade', qtd), OP.field('Modificador', mod)),
      h('div', { class: 'dicegrid' }, [4, 6, 8, 10, 12, 20, 100].map(mk)),
      h('div', { class: 'sect' }, 'Expressão livre'),
      h('div', { class: 'row', style: { flexWrap: 'nowrap' } }, h('div', { style: { flex: 1 } }, expr), h('button', { class: 'btn primary', style: { flex: 'none' }, onclick: () => go() }, 'Rolar')),
      h('div', { class: 'sect' }, 'Teste de atributo'),
      h('div', { class: 'grid2' }, OP.field('Atributo', attr), OP.field('Bônus (perícia)', bonus)),
      h('button', { class: 'btn', style: { width: '100%', marginTop: '10px' }, onclick: () => {
        const a = +attr.value, b = OP.num(bonus.value);
        const r = OP.dice.test(a, b);
        OP.showRoll('Teste (' + (a || 0) + ' dados)', r.total, 'd20 [' + r.rs.join(', ') + '] → ' + r.die + (b ? (b > 0 ? ' +' : ' −') + Math.abs(b) : ''), r.crit ? 'crit' : r.fail ? 'fail' : '', r.crit ? '20 NATURAL' : r.fail ? 'FALHA' : '');
        paintLog();
      } }, OP.icon('d20'), 'Testar'),
      h('div', { class: 'sect' }, 'Últimas rolagens'), logEl);
    function go() { if (expr.value.trim()) { OP.rollExpr(expr.value.trim(), expr.value.trim()); paintLog(); } }
    paintLog();
    OP.sheet({ title: 'Dados', body });
  }

  /* ---------- configurações / backup ---------- */
  async function exportBackup() {
    const data = { app: 'escudo-mestre', versao: 1, em: new Date().toISOString(), creatures: OP.data.creatures, rituals: OP.data.rituals, npcs: OP.data.npcs, weapons: OP.data.weapons, tracks: OP.data.tracks.map((t) => t) };
    OP.download('escudo-mestre-backup-' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify(data));
  }
  async function importBackup() {
    const [f] = await OP.pickFiles('application/json,.json');
    if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (d.app !== 'escudo-mestre') throw new Error('arquivo não reconhecido');
      const replace = await OP.confirm('Substituir os dados atuais pelo backup? (Cancelar = mesclar com o que já existe)', 'Substituir', true);
      for (const k of ['creatures', 'rituals', 'npcs', 'weapons']) {
        if (replace) { await OP.db.clear(k); OP.data[k] = []; }
        for (const it of d[k] || []) await OP.save(k, it);
      }
      await OP.normalizeAll();
      OP.live && OP.live.start();
      OP.toast('Backup importado');
      nav(cur);
    } catch (e) { OP.toast('Não consegui importar: ' + e.message, 3500); }
  }
  function liveSection() {
    const url = h('input', { placeholder: 'https://SEU-PROJETO-default-rtdb.firebaseio.com' });
    const site = h('input', { placeholder: 'https://SEU-USUARIO.github.io/NOME-DO-REPO/' });
    OP.meta.get('siteUrl', '').then((u) => { site.value = u || ''; });
    site.onchange = () => OP.meta.set('siteUrl', site.value.trim());
    const stat = h('p', { class: 'muted sm' }, '');
    OP.meta.get('liveUrl', '').then((u) => { url.value = u || ''; stat.textContent = u ? 'Ligado: as fichas dos jogadores atualizam em tempo real.' : 'Desligado.'; });
    return h('div', null,
      h('div', { class: 'sect' }, 'Ao vivo (tempo real)'),
      h('p', { class: 'muted sm' }, 'Mudanças na ficha do jogador (ritual, arma, vida…) aparecem na tela dele na hora. Precisa de um banco gratuito do Firebase (passo a passo no LEIA-ME). Cole aqui o endereço do Realtime Database.'),
      OP.field('Endereço do banco', url),
      OP.field('Endereço do site do app (para gerar o link dos jogadores)', site), stat,
      h('div', { class: 'row' },
        h('button', { class: 'btn primary', onclick: async () => { try { const n = await OP.live.enable(url.value); stat.textContent = 'Ligado (' + n + ' ficha(s)). Baixe e envie de novo o arquivo de cada jogador uma única vez: depois disso ele atualiza sozinho.'; OP.toast('Ao vivo ligado'); } catch (e) { stat.textContent = 'Erro: ' + e.message; } } }, 'Ligar'),
        h('button', { class: 'btn', onclick: async () => { await OP.live.disable(); stat.textContent = 'Desligado.'; } }, 'Desligar')));
  }

  function settings() {
    const keep = h('input', { type: 'checkbox', checked: !!OP.keepOn });
    keep.onchange = () => setKeepOn(keep.checked);
    const body = h('div', null,
      h('label', { class: 'switch' }, h('span', null, 'Manter a tela ligada', h('small', null, 'Evita o bloqueio automático durante a sessão')), keep),
      OP.playerMode ? null : liveSection(),
      h('div', { class: 'sect' }, 'Backup dos dados'),
      h('p', { class: 'muted sm' }, 'Exporta criaturas, rituais, NPCs, armas e a lista de faixas. Os arquivos de áudio ficam só neste aparelho (não entram no backup).'),
      h('div', { class: 'row' }, h('button', { class: 'btn', onclick: exportBackup }, 'Exportar backup'), h('button', { class: 'btn', onclick: importBackup }, 'Importar backup')),
      h('div', { class: 'sect' }, 'Arsenal'),
      h('button', { class: 'btn', style: { width: '100%' }, onclick: async () => { const n = await OP.seedRituals(); OP.toast(n ? n + ' rituais do livro restaurados' : 'Nenhum ritual do livro faltando'); } }, 'Restaurar rituais do livro que faltam'),
      h('button', { class: 'btn', style: { width: '100%' }, onclick: async () => { const n = await OP.seedWeapons(true); OP.toast(n ? n + ' itens padrão restaurados' : 'Nenhum item padrão faltando'); } }, 'Restaurar armas padrão que faltam'),
      OP.playerMode ? h('button', { class: 'btn', style: { width: '100%' }, onclick: async () => { await OP.meta.set('playerMode', false); location.reload(); } }, 'Sair do modo jogador (mostrar todas as abas)') : null,
      OP.tableMode ? h('button', { class: 'btn', style: { width: '100%' }, onclick: async () => { await OP.meta.set('tableMode', false); await OP.meta.set('ttConn', null); location.reload(); } }, 'Sair do modo mesa (tablet)') : null,
      h('div', { class: 'sect' }, 'Zona de perigo'),
      h('button', { class: 'btn danger', style: { width: '100%' }, onclick: async () => {
        if (!(await OP.confirm('Apagar TUDO (criaturas, rituais, NPCs, armas e sons)? Não dá para desfazer.', 'Apagar tudo'))) return;
        OP.audio.stopAll(0);
        for (const s of ['creatures', 'rituals', 'npcs', 'weapons', 'tracks', 'blobs']) await OP.db.clear(s);
        for (const k of Object.keys(OP.data)) OP.data[k] = [];
        await OP.seedWeapons();
        OP.toast('Tudo apagado'); nav(cur);
      } }, 'Apagar todos os dados'),
      h('p', { class: 'muted sm', style: { marginTop: '18px', textAlign: 'center' } }, 'Escudo do Mestre · app pessoal de mesa · feito para Ordem Paranormal'));
    OP.sheet({ title: 'Configurações', body });
  }
  let wl = null;
  async function setKeepOn(on) {
    OP.keepOn = on;
    OP.meta.set('keepOn', on);
    if (OP.native && OP.native.keepScreenOn) { try { OP.native.keepScreenOn(on); } catch (e) {} return; }
    try { if (on && navigator.wakeLock) wl = await navigator.wakeLock.request('screen'); else if (wl) { await wl.release(); wl = null; } } catch (e) {}
  }

  /* ---------- seed de exemplos ---------- */
  async function seedExamples() {
    if (await OP.meta.get('seededExamples', false)) return;
    const mk = OP.uid;
    await OP.save('creatures', {
      id: mk(), nome: 'Rastejante da Chuva (exemplo)', imagem: '', tipo: 'Criatura', elemento: 'Morte', tamanho: 'Médio', vd: 80, pvMax: 60, pvAtual: 60, defesa: 18, desloc: '9m, escalada 9m',
      attrs: { AGI: 3, FOR: 2, INT: 0, PRE: 1, VIG: 2 }, sanDT: 20, sanDano: '1d6', sanNota: 'Ao ver a criatura se arrastando pelo teto pela primeira vez. Quem falhar fica abalado por 1 rodada.',
      pericias: 'Furtividade +14, Percepção +10', resist: 'Balístico 5', imun: '', vuln: 'Fogo',
      ataques: [{ nome: 'Garras', teste: '+14', dano: '2d6+4', crit: '19/x2', alcance: 'Corpo a corpo' }], habilidades: [{ nome: 'Pele de Sombra', desc: 'Tem camuflagem total em áreas escuras.' }],
      notas: 'Criatura de exemplo — pode apagar.', criado: Date.now()
    });
    await OP.save('rituals', {
      id: mk(), nome: 'Véu de Sussurros (exemplo)', circulo: 2, elemento: 'Conhecimento', pe: 3, execucao: 'Padrão', alcance: 'Curto', alvoTipo: 'Alvo', alvo: '1 ser', duracao: 'Cena', resistencia: 'Vontade anula',
      descricao: 'Ritual de exemplo para mostrar a estrutura do grimório. Escreva aqui o efeito completo.', discente: { pe: 3, req: '3º círculo', texto: 'Afeta até 3 seres.' }, verdadeiro: { pe: 6, req: '4º círculo e Afinidade', texto: 'Dura até o fim do dia.' },
      fonte: 'Exemplo — pode apagar', fav: false, criado: Date.now()
    });
    await OP.meta.set('seededExamples', true);
  }

  /* garante o formato novo (ficha) nos dados antigos */
  OP.normalizeAll = async function () {
    for (const st of ['creatures', 'npcs']) {
      for (const c of OP.data[st]) {
        const before = JSON.stringify(c);
        OP.fx.normalize(c, st);
        if (JSON.stringify(c) !== before) await OP.db.put(st, c);
      }
    }
  };

  /* ---------- boot ---------- */
  async function boot() {
    const tabs = $('#tabs');
    TABS.forEach(([k, label, icon]) => {
      const b = h('button', { 'data-t': k, onclick: () => nav(k) }, OP.icon(icon), label);
      tabs.appendChild(b);
    });
    $('#fab-dice').appendChild(OP.icon('d20'));
    $('#fab-dice').onclick = diceSheet;
    $('#gear').appendChild(OP.icon('gear'));
    $('#gear').onclick = settings;
    try {
      await OP.loadAll();
      if (!(await OP.meta.get('seededWeapons', false))) { await OP.seedWeapons(); await OP.meta.set('seededWeapons', true); await seedExamples(); }
      if (!(await OP.meta.get('seededRituals', false))) { await OP.seedRituals(); await OP.meta.set('seededRituals', true); }
      await OP.normalizeAll();
      await OP.initSounds();
      OP.keepOn = await OP.meta.get('keepOn', false);
      if (OP.keepOn) setKeepOn(true);
    } catch (e) {
      OP.toast('Erro ao abrir o banco de dados: ' + e.message, 6000);
    }
    let openId = null;
    try {
      const mj = location.hash.match(/[#&]m=([A-Za-z0-9_\-]+)/);
      if (mj) {
        const f = await OP.live.join(mj[1]);
        await OP.meta.set('playerMode', true);
        openId = f.id;
        history.replaceState(null, '', location.pathname);
      }
      const mt = location.hash.match(/[#&]t=([A-Za-z0-9_\-]+)/);
      if (mt) {
        const d = JSON.parse(OP.tabletop.unb64u(mt[1]));
        if (!d.u || !d.r) throw new Error('link incompleto');
        await OP.meta.set('ttConn', { u: d.u, r: d.r }); await OP.meta.set('tableMode', true);
        history.replaceState(null, '', location.pathname);
      }
      const m = location.hash.match(/[#&]j=([A-Za-z0-9_\-]+)/);
      if (m) {
        const r = await OP.share.importText('#j=' + m[1], false);
        await OP.meta.set('playerMode', true);
        openId = r.ficha.id;
        history.replaceState(null, '', location.pathname);
        OP.toast(r.updated ? 'Ficha atualizada' : 'Ficha recebida', 2200);
      }
    } catch (e) { OP.toast('Link de ficha inválido: ' + e.message, 4000); }
    OP.playerMode = await OP.meta.get('playerMode', false).catch(() => false);
    OP.tableMode = await OP.meta.get('tableMode', false).catch(() => false);
    if (OP.tableMode) { document.body.classList.add('ttfull'); OP.playerMode = false; }
    const keep = OP.tableMode ? ['tabletop'] : OP.playerMode ? ['players', 'tabletop'] : null;
    if (keep) $('#tabs').querySelectorAll('button').forEach((b) => { if (!keep.includes(b.dataset.t)) b.style.display = 'none'; });
    nav(OP.tableMode ? 'tabletop' : OP.playerMode ? 'players' : await OP.meta.get('lastTab', 'bestiary').catch(() => 'bestiary'));
    if (openId) OP.ficha.open('npcs', openId);
    if (!OP.native && 'serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  }
  document.addEventListener('DOMContentLoaded', boot);
})();
