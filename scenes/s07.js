/* Слайд 7 · Фінал. Кроки: та сама розвилка, що на слайді 1 → дороги згасають, лишається одна лінія → запитання, пауза, фінальна фраза */
Deck.scene(7, { beats: 3, cap: false, mount(el) {
  const { p, a, fig, rng } = Deck, rnd = rng(11), f = n => n.toFixed(1), P = [];
  function grow(x, y, an, len, dp) {                       // те саме дерево, що й на слайді 1
    const bend = (rnd() - .5) * .5, cx = x + Math.cos(an) * len * .55, cy = y + Math.sin(an) * len * .55;
    const ex = x + Math.cos(an + bend) * len, ey = Math.max(y + Math.sin(an + bend) * len, 90);
    P.push({ d: `M${f(x)} ${f(y)}Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}`, dp, ex, ey });
    if (dp >= 3) return;
    const ea = Math.atan2(ey - cy, ex - cx), sp = .5 + rnd() * .25;
    grow(ex, ey, ea - sp, len * .66, dp + 1); grow(ex, ey, ea + sp, len * .66, dp + 1);
  }
  grow(960, 690, -Math.PI / 2 - .8, 320, 0); grow(960, 690, -Math.PI / 2 + .8, 320, 0);
  const dl = (q, i) => (.5 + q.dp * .55 + (i % 5) * .06).toFixed(2);
  const E = P.filter(q => q.dp === 2).sort((u, v) => u.ex - v.ex), W = ['виховання', 'досвід', 'характер', 'емоції', 'процеси в мозку'];
  el.insertAdjacentHTML('beforeend', `
<style>
#s7 .d0{stroke:var(--amber);stroke-width:5}#s7 .d1{stroke:var(--amber2);stroke-width:3.4}#s7 .d2{stroke:var(--blue2);stroke-width:2.2}#s7 .d3{stroke:var(--blue);stroke-width:1.5}
#s7 .gl{stroke-width:18;opacity:.13}#s7 .gl.d1{stroke-width:11}
#s7 .lb{font:400 21px var(--ui);fill:#a9bbdb}
#s7 .tree{transition:opacity 3.6s ease .2s}#s7.b1 .tree{opacity:0}
#s7 .ln{stroke:var(--amber);stroke-width:5}#s7 .lg{stroke-width:24;opacity:.14}
#s7 .hl{transition:opacity 2.4s ease}
</style>
<svg class="bg" viewBox="0 0 1920 1080" aria-hidden="true">
<defs>
<radialGradient id="s7h"><stop offset="0" stop-color="#ffa62b" stop-opacity=".22"/><stop offset="1" stop-color="#ffa62b" stop-opacity="0"/></radialGradient>
<radialGradient id="s7g"><stop offset="0" stop-color="#ffa62b" stop-opacity=".5"/><stop offset="1" stop-color="#ffa62b" stop-opacity="0"/></radialGradient>
</defs>
<circle class="f" cx="960" cy="800" r="420" fill="url(#s7h)"${a(0)}/>
<ellipse class="f" cx="960" cy="1010" rx="230" ry="30" fill="url(#s7g)"${a(0)}/>
${p('M960 940V690', 'd0', 0)}
<g class="tree">
${P.filter(q => q.dp < 2).map((q, i) => p(q.d, 'gl d' + q.dp, 0, dl(q, i))).join('')}
${P.map((q, i) => p(q.d, 'd' + q.dp, 0, dl(q, i))).join('')}
${P.filter(q => q.dp < 3).map((q, i) => `<circle class="f" cx="${f(q.ex)}" cy="${f(q.ey)}" r="${[7, 5, 3.5][q.dp]}" fill="${['#ffa62b', '#e8b36a', '#8fa8cf'][q.dp]}"${a(0, +dl(q, i) + 1.6)}/>`).join('')}
${[0, 2, 4, 5, 7].map((k, j) => E[k] ? `<text class="f lb" x="${f(E[k].ex)}" y="${f(E[k].ey - 20)}" text-anchor="${E[k].ex < 380 ? 'start' : E[k].ex > 1540 ? 'end' : 'middle'}"${a(0, 3.2 + j * .25)}>${W[j]}</text>` : '').join('')}
</g>
${p('M960 690V-20', 'ln lg', 1, 1.6)}${p('M960 690V-20', 'ln', 1, 1.6)}
<g class="f"${a(0, .3)}>${fig(960, 1010, 1)}</g>
</svg>
<p class="t" style="top:170px;font-size:116px"${a(2, .6)}>ХТО НАСПРАВДІ КЕРУЄ НАШИМ ЖИТТЯМ?</p>
<p class="sm" style="top:610px;left:360px;right:360px;font-size:38px"${a(2, 4)}>Перш ніж керувати своїм життям, варто хоча б замислитися: хто насправді тримає кермо?</p>`);
}});
