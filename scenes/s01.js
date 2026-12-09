/* Слайд 1 · Ми справді вільні?
   Крок 1: постать, світло, дві дороги. Крок 2: розгалуження і чинники. Крок 3: головне запитання. */
Deck.scene(1, {
  beats: 3,
  mount(el) {
    const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const rnd = rng(11), f = n => n.toFixed(1);
    const paths = [];

    function grow(x, y, a, len, depth) {
      const bend = (rnd() - .5) * .5;
      const cx = x + Math.cos(a) * len * .55, cy = y + Math.sin(a) * len * .55;
      const ex = x + Math.cos(a + bend) * len, ey = Math.max(y + Math.sin(a + bend) * len, 90);
      paths.push({ d: `M${f(x)} ${f(y)}Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}`, depth, ex, ey });
      if (depth >= 3) return;
      const ea = Math.atan2(ey - cy, ex - cx), sp = .5 + rnd() * .25;
      grow(ex, ey, ea - sp, len * .66, depth + 1);
      grow(ex, ey, ea + sp, len * .66, depth + 1);
    }
    const FORK = 690;
    grow(960, FORK, -Math.PI / 2 - .8, 320, 0);
    grow(960, FORK, -Math.PI / 2 + .8, 320, 0);

    const delay = (p, i) => p.depth ? ((p.depth - 1) * .85 + (i % 5) * .07).toFixed(2) : (i ? 1 : 0);
    const trunk = `<path class="r d0" pathLength="1" d="M960 940V${FORK}" style="--d:0s"/>`;
    const glow = paths.filter(p => p.depth < 2).map((p, i) => `<path class="r gl d${p.depth}" pathLength="1" d="${p.d}" style="--d:${delay(p, i)}s"/>`).join('');
    const lines = paths.map((p, i) => `<path class="r d${p.depth}" pathLength="1" d="${p.d}" style="--d:${delay(p, i)}s"/>`).join('');
    const nodes = paths.filter(p => p.depth < 3).map((p, i) => `<circle class="n n${p.depth}" cx="${f(p.ex)}" cy="${f(p.ey)}" r="${[7, 5, 3.5][p.depth]}" style="--d:${delay(p, i)}s"/>`).join('');

    const ends = paths.filter(p => p.depth === 2).sort((a, b) => a.ex - b.ex);
    const words = ['виховання', 'досвід', 'характер', 'емоції', 'процеси в мозку'];
    const labels = [0, 2, 4, 5, 7].map((k, j) => {
      const p = ends[k]; if (!p) return '';
      const anchor = p.ex < 380 ? 'start' : p.ex > 1540 ? 'end' : 'middle';
      return `<text class="lb" x="${f(p.ex)}" y="${f(p.ey - 20)}" text-anchor="${anchor}" style="--k:${j}">${words[j]}</text>`;
    }).join('');

    let dust = '';
    for (let i = 0; i < 28; i++) {
      dust += `<circle cx="${f(rnd() * 1920)}" cy="${f(90 + rnd() * 900)}" r="${(.8 + rnd() * 1.4).toFixed(1)}" style="--dx:${f((rnd() - .5) * 70)}px;--dy:${f(-20 - rnd() * 60)}px;animation-duration:${f(9 + rnd() * 8)}s;animation-delay:-${f(rnd() * 12)}s;opacity:${(.15 + rnd() * .35).toFixed(2)}"/>`;
    }

    const q = ['Чи', 'справді', 'ми', 'самі', 'обираємо', 'своє', 'життя?'].map((w, i) => `<span style="--i:${i}">${w}</span>`).join(' ');

    el.insertAdjacentHTML('beforeend', `
<style>
#s1 svg{position:absolute;inset:0;width:1920px;height:1080px}
#s1 .halo,#s1 .fig,#s1 .dust{opacity:0;transition:opacity 2.4s ease}
#s1 .fig{transition-duration:1.8s;transition-delay:.3s}
#s1.b0 .halo,#s1.b0 .fig,#s1.b0 .dust{opacity:1}
#s1 .dust circle{fill:#dfe6f2;animation:s1d ease-in-out infinite alternate}
@keyframes s1d{to{transform:translate(var(--dx),var(--dy))}}
#s1 .r{fill:none;stroke-dasharray:1 1.2;stroke-dashoffset:1.1;transition:stroke-dashoffset 1.8s cubic-bezier(.45,0,.2,1)}
#s1 .d0{stroke:var(--amber);stroke-width:5}
#s1 .d1{stroke:var(--amber2);stroke-width:3.4}
#s1 .d2{stroke:var(--blue2);stroke-width:2.2}
#s1 .d3{stroke:var(--blue);stroke-width:1.5}
#s1 .gl{stroke-width:18;opacity:.13}
#s1 .gl.d1{stroke-width:11}
#s1.b0 .d0{stroke-dashoffset:0;transition-delay:calc(1.2s + var(--d))}
#s1.b1 .d1,#s1.b1 .d2,#s1.b1 .d3{stroke-dashoffset:0;transition-delay:var(--d)}
#s1 .n{opacity:0;transition:opacity .7s ease}
#s1 .n0{fill:var(--amber)}#s1 .n1{fill:var(--amber2)}#s1 .n2{fill:var(--blue2)}
#s1.b0 .n0{opacity:1;transition-delay:calc(2.9s + var(--d))}
#s1.b1 .n1,#s1.b1 .n2{opacity:1;transition-delay:calc(1.7s + var(--d))}
#s1 .lb{font:400 21px var(--ui);letter-spacing:.06em;fill:#a9bbdb;opacity:0;transition:opacity 1.2s ease}
#s1.b1 .lb{opacity:1;transition-delay:calc(3s + var(--k) * .3s)}
#s1 .tree{transition:opacity 1.8s ease}
#s1.b2 .tree{opacity:.2}
#s1 .q{position:absolute;left:160px;right:160px;top:200px;z-index:2;text-align:center;font:600 120px/1.04 var(--display);letter-spacing:-.01em}
#s1 .q::before{content:"";position:absolute;left:-220px;right:-220px;top:-140px;bottom:-140px;z-index:-1;background:radial-gradient(ellipse at center,rgba(9,10,13,.92),rgba(9,10,13,.7) 45%,transparent 72%);opacity:0;transition:opacity 1.6s ease}
#s1.b2 .q::before{opacity:1}
#s1 .q span{display:inline-block;opacity:0;transform:translateY(26px);transition:opacity 1.1s ease,transform 1.1s cubic-bezier(.2,.7,.2,1)}
#s1.b2 .q span{opacity:1;transform:none;transition-delay:calc(.5s + var(--i) * .14s)}
#s1 .sub{position:absolute;left:0;right:0;top:515px;z-index:2;text-align:center;font:400 26px var(--ui);letter-spacing:.14em;color:var(--amber);opacity:0;transition:opacity 1.4s ease}
#s1.b2 .sub{opacity:1;transition-delay:2s}
</style>
<svg viewBox="0 0 1920 1080" aria-hidden="true">
  <defs>
    <radialGradient id="s1h" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffa62b" stop-opacity=".22"/><stop offset="1" stop-color="#ffa62b" stop-opacity="0"/></radialGradient>
    <radialGradient id="s1g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffa62b" stop-opacity=".5"/><stop offset="1" stop-color="#ffa62b" stop-opacity="0"/></radialGradient>
  </defs>
  <g class="dust">${dust}</g>
  <circle class="halo" cx="960" cy="800" r="420" fill="url(#s1h)"/>
  <g class="tree">${glow}${trunk}${lines}${nodes}${labels}</g>
  <g class="fig" transform="translate(960 1010)">
    <ellipse cx="0" cy="0" rx="230" ry="30" fill="url(#s1g)"/>
    <circle cx="0" cy="-236" r="20" fill="#07080a" stroke="#ffa62b" stroke-opacity=".6" stroke-width="1.5"/>
    <path d="M-36 -200Q0 -220 36 -200L44 -112L30 -106L26 0H4L0 -90L-4 0H-26L-30 -106L-44 -112Z" fill="#07080a" stroke="#ffa62b" stroke-opacity=".6" stroke-width="1.5" stroke-linejoin="round"/>
  </g>
</svg>
<h1 class="q">${q}</h1>
<p class="sub">Проблема свободи волі</p>`);
  }
});
