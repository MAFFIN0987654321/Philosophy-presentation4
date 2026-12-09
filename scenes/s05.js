/* Слайд 5 · Сартр. Кроки: вибір неминучий → простір розширюється, нові шляхи → ключова фраза → відповідальність */
Deck.scene(5, { beats: 4, mount(el) {
  const { p, a, fig } = Deck;
  const rd = (x, b, dl, c) => p(`M960 985Q${960 + (x - 960) * .22} 720 ${x} 540`, c, b, dl);
  el.insertAdjacentHTML('beforeend', `
<style>
#s5 .rd{stroke:var(--amber);stroke-width:5}#s5 .rf{stroke:var(--amber2);stroke-width:3.5}#s5 .hz{stroke:#3a4150;stroke-width:1.5}
#s5 .rds{transition:opacity 1.6s ease}#s5.b2 .rds{opacity:.3}
#s5 .hg{transform-origin:960px 540px;transition:opacity 1.2s ease,transform 3.2s cubic-bezier(.3,0,.2,1)}
#s5.b1 .hg{transform:scale(1.4,1)}
#s5 .sm{color:#cfd7e6}
#s5.b1 .a0,#s5.b2 .a1{opacity:0}
</style>
<svg class="bg" viewBox="0 0 1920 1080" aria-hidden="true">
<defs>
<linearGradient id="s5s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffa62b" stop-opacity=".12"/><stop offset="1" stop-color="#ffa62b" stop-opacity="0"/></linearGradient>
<radialGradient id="s5h"><stop offset="0" stop-color="#ffa62b" stop-opacity=".28"/><stop offset="1" stop-color="#ffa62b" stop-opacity="0"/></radialGradient>
</defs>
<rect class="f" y="540" width="1920" height="540" fill="url(#s5s)"${a(0)}/>
<ellipse class="f hg" cx="960" cy="540" rx="760" ry="130" fill="url(#s5h)"${a(0)}/>
<ellipse class="f" cx="960" cy="330" rx="780" ry="250" fill="url(#s5h)"${a(2)}/>
${p('M0 540H1920', 'hz', 0, .2)}
<g class="rds">${[560, 960, 1360].map((x, i) => rd(x, 0, 1 + i * .3, 'rd')).join('')}${[120, 350, 1570, 1800].map((x, i) => rd(x, 1, i * .35, 'rf')).join('')}</g>
<g class="f"${a(0, .3)}>${fig(960, 1000, .8, '#cfd7e6')}</g>
</svg>
<p class="sm a0" style="top:210px"${a(0, 1.5)}>Навіть відмова від вибору — теж вибір</p>
<p class="sm a1" style="top:210px"${a(1, 2)}>Ми не обираємо обставин, але відповідаємо за те, що робимо далі</p>
<p class="t" style="top:150px;font-size:128px"${a(2)}>Людина приречена бути вільною</p>
<p class="sm" style="top:470px;color:var(--amber)"${a(3)}>Свобода — це ще й відповідальність за власний вибір</p>`);
}});
