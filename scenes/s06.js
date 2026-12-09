/* Слайд 6 · Компатибілізм. Кроки: холодна причинна система → бурштинова людина → її шлях крізь систему → висновок */
Deck.scene(6, { beats: 4, mount(el) {
  const { p, a, fig, rng } = Deck, rnd = rng(23), R = Math.round, G = [];
  for (let j = 0; j < 5; j++) { G[j] = []; for (let i = 0; i < 9; i++) G[j][i] = [R(160 + i * 200 + (rnd() - .5) * 50), R(130 + j * 190 + (rnd() - .5) * 50)]; }
  let d = '', n = '';
  G.forEach((row, j) => row.forEach((u, i) => {
    n += `<circle class="f" cx="${u[0]}" cy="${u[1]}" r="5" fill="#4f7cbf"${a(0, (i + j) * .12)}/>`;
    if (i < 8) d += `M${u}L${row[i + 1]}`;
    if (j < 4) d += `M${u}L${G[j + 1][i]}`;
  }));
  const route = [[4, 3], [4, 2], [5, 2], [5, 1], [6, 1], [6, 0]].map(([i, j]) => G[j][i]);
  const ap = 'M960 716L' + route.join('L');
  el.insertAdjacentHTML('beforeend', `
<style>
#s6 .ed{stroke:var(--blue);stroke-opacity:.55;stroke-width:1.5;transition-duration:3s}
#s6 .lat{transition:opacity 1.8s ease}#s6.b3 .lat{opacity:.3}
#s6 .ap{stroke:var(--amber);stroke-width:5;stroke-linejoin:round;transition-duration:2.6s}
#s6 .ag{stroke-width:20;opacity:.14}
#s6 .halo{opacity:0;transform:scale(.25);transform-origin:960px 860px;transition:opacity 2s ease,transform 2.6s cubic-bezier(.2,.7,.2,1)}
#s6.b1 .halo{opacity:1;transform:none}
#s6.b1 .a0,#s6.b2 .a1,#s6.b3 .a2{opacity:0}
</style>
<svg class="bg" viewBox="0 0 1920 1080" aria-hidden="true">
<defs><radialGradient id="s6h"><stop offset="0" stop-color="#ffa62b" stop-opacity=".34"/><stop offset="1" stop-color="#ffa62b" stop-opacity="0"/></radialGradient></defs>
<g class="lat">${p(d, 'ed', 0, .2)}${n}</g>
<circle class="halo" cx="960" cy="860" r="360" fill="url(#s6h)"/>
${p(ap, 'ap ag', 2)}${p(ap, 'ap', 2)}
${route.map((c, i) => `<circle class="f" cx="${c[0]}" cy="${c[1]}" r="9" fill="#ffa62b"${a(2, .5 + i * .28)}/>`).join('')}
<g class="f"${a(1, .4)}>${fig(960, 1010, 1.15, '#ffa62b')}</g>
</svg>
<p class="sm bl a0"${a(0, 1.5)}>Свобода не означає відсутність причин</p>
<p class="sm bl a1"${a(1, 2)}>Людина здатна обмірковувати свої дії</p>
<p class="sm bl a2"${a(2, 2)}>Змінювати погляди, контролювати поведінку</p>
<p class="t" style="top:330px;font-size:70px"${a(3)}>Ми не обираємо всі умови, але впливаємо на те, ким стаємо</p>`);
}});
