/* Compartilhar ficha de jogador: link (dados comprimidos no #hash), código ou arquivo */
(function () {
  const { h, uid } = OP;
  const b64 = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64 = (t) => { const s = atob(t.replace(/-/g, '+').replace(/_/g, '/')); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };
  async function pipe(bytes, S) { const st = new S('deflate-raw'); const w = st.writable.getWriter(); w.write(bytes); w.close(); return new Uint8Array(await new Response(st.readable).arrayBuffer()); }

  function clean(c) {
    const d = JSON.parse(JSON.stringify(c));
    delete d.imagem; delete d.id; if (d.live) d.live = { url: d.live.url, room: d.live.room }; delete d.estadoT;
    return d;
  }
  async function encode(c) {
    if (!c.shareId) { c.shareId = uid(); await OP.save('npcs', c); }
    let bytes = new TextEncoder().encode(JSON.stringify({ escudo: 'ficha', v: 1, ficha: clean(c) }));
    let pre = 'p';
    if (window.CompressionStream) { bytes = await pipe(bytes, CompressionStream); pre = 'z'; }
    return pre + b64(bytes);
  }
  async function decode(txt) {
    txt = String(txt || '').trim();
    const m = txt.match(/[#?&]j=([A-Za-z0-9_\-]+)/);
    if (m) txt = m[1];
    if (txt[0] === '{') return JSON.parse(txt);
    let bytes = unb64(txt.slice(1));
    if (txt[0] === 'z') { if (!window.DecompressionStream) throw new Error('este navegador não descomprime o link'); bytes = await pipe(bytes, DecompressionStream); }
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  /* o que pertence ao jogador e não é sobrescrito quando o mestre manda uma atualização */
  const PLAYER_OWNED = ['pvAtual', 'sanAtual', 'peAtual', 'condicoes', 'notas'];
  const sig = (c) => {
    const d = clean(c);
    PLAYER_OWNED.concat(['shareId', 'enviadoSig', 'enviadoEm', 'jogador', 'live', 'estadoT', 'inventario']).forEach((k) => delete d[k]);
    const t = JSON.stringify(d); let x = 5381; for (let i = 0; i < t.length; i++) x = ((x << 5) + x + t.charCodeAt(i)) | 0; return String(x);
  };
  function merge(local, inc) {
    const out = Object.assign({}, inc, { id: local.id });
    if (local.imagem) out.imagem = local.imagem;
    PLAYER_OWNED.forEach((k) => { if (local[k] !== undefined) out[k] = local[k]; });
    out.pvAtual = Math.min(out.pvAtual, out.pvMax); out.sanAtual = Math.min(out.sanAtual, out.sanMax); out.peAtual = Math.min(out.peAtual, out.peMax);
    const inv = inc.inventario || [];
    out.inventario = inv.concat((local.inventario || []).filter((i) => !inv.some((x) => x.id === i.id)));
    return out;
  }
  function diff(local, inc) {
    const out = [];
    const nomes = (a) => (a || []).map((x) => x.nome);
    [['armas', 'arma'], ['rituais', 'ritual'], ['habilidades', 'habilidade'], ['inventario', 'item']].forEach(([k, l]) => {
      const antes = nomes(local[k]); const novos = nomes(inc[k]).filter((n) => !antes.includes(n));
      if (novos.length) out.push('+ ' + l + (novos.length > 1 ? 's' : '') + ': ' + novos.join(', '));
      const sumiu = antes.filter((n) => !nomes(inc[k]).includes(n));
      if (sumiu.length && k !== 'inventario') out.push('− ' + l + ': ' + sumiu.join(', '));
    });
    if (local.nex !== inc.nex) out.push('NEX ' + local.nex + ' → ' + inc.nex);
    if (local.classe !== inc.classe || local.trilha !== inc.trilha) out.push('Classe/trilha: ' + [inc.classe, inc.trilha].filter(Boolean).join(' / '));
    ['AGI', 'FOR', 'INT', 'PRE', 'VIG'].forEach((a) => { const x = (local.attrs || {})[a], y = (inc.attrs || {})[a]; if (x !== y) out.push(a + ' ' + x + ' → ' + y); });
    if (local.pvMax !== inc.pvMax || local.sanMax !== inc.sanMax || local.peMax !== inc.peMax) out.push('Máximos: PV ' + inc.pvMax + ' · SAN ' + inc.sanMax + ' · PE ' + inc.peMax);
    return out;
  }
  function ask(local, inc) {
    return new Promise((res) => {
      const dif = diff(local, inc);
      const sh = OP.sheet({ title: 'Atualizar ficha de ' + local.nome, onClose: () => res(null), body: h('div', null,
        h('p', { class: 'muted sm' }, 'Você já tem essa ficha. O que mudou na versão recebida:'),
        dif.length ? h('div', { class: 'block' }, dif.map((l) => h('div', { style: { padding: '2px 0' } }, l))) : h('div', { class: 'block' }, 'Nenhuma diferença de estrutura (talvez só vida, sanidade e notas).'),
        h('p', { class: 'muted sm' }, 'Atualizar mantendo progresso: troca atributos, perícias, armas, rituais e habilidades pelos novos, mas preserva vida, sanidade, PE atuais, condições, anotações e itens extras do inventário que você tem. Substituir tudo: fica igual ao arquivo recebido.')),
        foot: [h('button', { class: 'btn', onclick: () => { res('replace'); sh.close(true); } }, 'Substituir tudo'),
          h('button', { class: 'btn primary', onclick: () => { res('merge'); sh.close(true); } }, 'Atualizar mantendo progresso')] });
      if (!OP.playerMode) sh.body && 0;
    });
  }
  async function importText(txt, interactive) {
    const d = await decode(txt);
    if (d.escudo !== 'ficha' || !d.ficha) throw new Error('não é uma ficha do Escudo do Mestre');
    const f = d.ficha;
    f.jogador = true;
    if (typeof f.imagem === 'string' && !f.imagem.startsWith('data:image/')) delete f.imagem;
    const old = f.shareId && OP.data.npcs.find((x) => x.shareId === f.shareId);
    let out = f;
    if (old) {
      OP.fx.normalize(f, 'npcs');
      const mode = interactive === false ? 'merge' : await ask(old, f);
      if (!mode) return { cancelled: true };
      out = mode === 'merge' ? merge(old, f) : Object.assign(f, { id: old.id, imagem: old.imagem || f.imagem });
    } else f.id = uid();
    if (old && old.live) out.live = old.live; else if (out.live) out.live.role = 'player';
    OP.fx.normalize(out, 'npcs');
    if (out.enviadoSig === undefined) delete out.enviadoSig;
    await OP.save('npcs', out);
    if (out.live && OP.live) OP.live.connect(out);
    return { ficha: out, updated: !!old };
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
    const t = h('textarea', { style: { position: 'fixed', opacity: 0 } }, text);
    document.body.appendChild(t); t.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    t.remove(); return ok;
  }

  async function open(c) {
    const link = OP.live ? await OP.live.joinLink(c) : '';
    c.enviadoSig = sig(c); c.enviadoEm = Date.now();
    const code = await encode(c);
    const file = 'ficha-' + OP.norm(c.nome).replace(/[^a-z0-9]+/g, '-') + '.json';
    const json = JSON.stringify({ escudo: 'ficha', v: 1, ficha: clean(c) });
    const sendLink = async () => { if (navigator.share) { try { await navigator.share({ title: 'Ficha de ' + c.nome, text: 'Sua ficha no Escudo do Mestre:', url: link }); return; } catch (e) { if (e && e.name === 'AbortError') return; } } OP.toast((await copy(link)) ? 'Link copiado' : 'Não consegui copiar', 1600); };
    OP.sheet({ title: 'Ficha de ' + c.nome, body: h('div', null,
      link ? h('div', null, h('p', { class: 'muted sm' }, 'Mande este link ao jogador. Ele abre no navegador do celular, sem instalar nada, e a ficha atualiza em tempo real. Dá para usar "Adicionar à tela inicial" para ficar como app.'), h('button', { class: 'btn primary', style: { width: '100%' }, onclick: sendLink }, 'Enviar link da ficha'), h('div', { class: 'sect' }, 'Sem internet / alternativa')) : h('p', { class: 'muted sm' }, 'Para gerar um link direto, ligue o Ao vivo e informe o endereço do site do app em Configurações.'),
      h('p', { class: 'muted sm' }, 'Baixe a ficha e mande o arquivo para o jogador (WhatsApp, Drive etc.). Ele abre o app, vai em Jogadores → Importar ficha e escolhe o arquivo. Se você mudar a ficha, baixe e envie de novo: ela atualiza a mesma ficha.'),
      h('button', { class: 'btn primary', style: { width: '100%' }, onclick: () => OP.download(file, json) }, 'Baixar ficha (arquivo)'),
      h('div', { class: 'sect' }, 'Alternativa'),
      h('p', { class: 'muted sm' }, 'Copiar um código de texto, que o jogador cola em Importar ficha.'),
      h('button', { class: 'btn', style: { width: '100%' }, onclick: async () => OP.toast((await copy(code)) ? 'Código copiado' : 'Não consegui copiar', 1600) }, 'Copiar código'),
      h('p', { class: 'muted sm', style: { marginTop: '12px' } }, 'A imagem do personagem não vai junto. Quem receber o arquivo vê a ficha completa.')) });
  }

  OP.share = { open, importText, decode, copy, sig, diff };
})();
