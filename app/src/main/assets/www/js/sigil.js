/* Sigilo original gerado por ritual (elemento + círculo + nome) — usado como ilustração padrão */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const hash = (s) => { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return x >>> 0; };
  const rng = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const GLYPH = {
    Sangue: '<path d="M0 -19 C10 -5 14 3 14 9 A14 14 0 0 1 -14 9 C-14 3 -10 -5 0 -19Z"/>',
    Morte: '<path d="M7 -17 A18 18 0 1 0 7 17 A14 14 0 1 1 7 -17Z"/><circle cx="9" cy="-3" r="2.2"/>',
    Conhecimento: '<path d="M-19 0 Q0 -17 19 0 Q0 17 -19 0Z" fill="none" stroke="currentColor" stroke-width="2.2"/><circle r="6"/><circle r="2.4" fill="#0b0b0e"/>',
    Energia: '<path d="M5 -19 L-11 3 H-1 L-6 19 L11 -5 H1Z"/>',
    Medo: ''
  };
  function spiral() { let d = 'M0 0'; for (let a = 0; a < 15; a += 0.25) { const r = a * 1.25; d += 'L' + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1); } return '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'; }
  OP.sigil = (r, size) => {
    size = size || 48;
    const rnd = rng(hash((r.nome || '') + (r.elemento || '')));
    const c = Math.max(1, Math.min(4, +r.circulo || 1));
    let g = '<circle r="46" fill="none" stroke="currentColor" stroke-width="1.6"/>';
    for (let i = 1; i < c; i++) g += '<circle r="' + (46 - i * 5.5) + '" fill="none" stroke="currentColor" stroke-width="' + (i % 2 ? 0.7 : 1.1) + '"' + (i % 2 ? ' stroke-dasharray="2 3"' : '') + ' opacity=".7"/>';
    const n = 8 + Math.floor(rnd() * 9);
    for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832 + rnd() * 0.15, l = 3 + rnd() * 4; g += '<line x1="' + (Math.cos(a) * 46).toFixed(1) + '" y1="' + (Math.sin(a) * 46).toFixed(1) + '" x2="' + (Math.cos(a) * (46 - l)).toFixed(1) + '" y2="' + (Math.sin(a) * (46 - l)).toFixed(1) + '" stroke="currentColor" stroke-width="1" opacity=".6"/>'; }
    const k = 5 + Math.floor(rnd() * 4) + c, step = Math.max(2, Math.floor(k / 2) - (k % 2 === 0 ? 1 : 0)); let pts = [];
    for (let i = 0; i < k; i++) { const a = ((i * step) / k) * 6.2832 - 1.5708; pts.push((Math.cos(a) * 30).toFixed(1) + ',' + (Math.sin(a) * 30).toFixed(1)); }
    g += '<polygon points="' + pts.join(' ') + '" fill="none" stroke="currentColor" stroke-width=".9" opacity=".55"/>';
    g += '<g fill="currentColor" opacity=".95">' + (r.elemento === 'Medo' ? spiral() : GLYPH[r.elemento] !== undefined ? GLYPH[r.elemento] : '<path d="M-14 0H14M0 -14V14M-10 -10L10 10M10 -10L-10 10" stroke="currentColor" stroke-width="2.2" fill="none"/>') + '</g>';
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '-50 -50 100 100'); s.setAttribute('width', size); s.setAttribute('height', size); s.setAttribute('class', 'sigil');
    s.innerHTML = g;
    return s;
  };
})();
