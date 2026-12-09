/* Слайд 3 · Спіноза. Кроки: бажання → невидимі нитки → камера наближається, нитки видно → висновок */
Deck.scene(3, { beats: 4, mount(el) {
  const { p, a, fig } = Deck;
  const T = [[300,420,'спогади',-60,120],[420,860,'оточення',60,-80],[640,230,'реклама',-100,-40],[1300,230,'емоції',120,-30],[1560,520,'досвід',-60,140],[1600,900,'обставини',110,40]];
  el.insertAdjacentHTML('beforeend', `
<style>
#s3 .cam{transform-origin:960px 790px;transition:transform 3.4s cubic-bezier(.4,0,.2,1),opacity 1.8s ease}
#s3.b2 .cam{transform:scale(1.28)}
#s3.b3 .cam{opacity:.22}
#s3 .th{stroke:var(--blue2);stroke-width:1.6;stroke-opacity:.14;transition:stroke-dashoffset 1.8s ease,stroke-opacity 2.4s ease,stroke-width 2.4s ease}
#s3.b2 .th{stroke-opacity:.9;stroke-width:2.4}
#s3 .lb{font:400 26px var(--ui);fill:#a9bbdb;text-anchor:middle}
#s3.b2 .a0,#s3.b3 .a1{opacity:0}
</style>
<svg class="bg" viewBox="0 0 1920 1080" aria-hidden="true">
<defs>
<radialGradient id="s3g"><stop offset="0" stop-color="#4f7cbf" stop-opacity=".16"/><stop offset="1" stop-color="#4f7cbf" stop-opacity="0"/></radialGradient>
<radialGradient id="s3d"><stop offset="0" stop-color="#ffa62b" stop-opacity=".95"/><stop offset="1" stop-color="#ffa62b" stop-opacity="0"/></radialGradient>
</defs>
<g class="cam">
<circle class="f" cx="960" cy="800" r="340" fill="url(#s3g)"${a(0)}/>
${T.map((t, i) => p(`M960 790Q${(960 + t[0]) / 2 + t[3]} ${(790 + t[1]) / 2 + t[4]} ${t[0]} ${t[1]}`, 'th', 1, i * .2)).join('')}
${T.map((t, i) => `<circle class="f" cx="${t[0]}" cy="${t[1]}" r="7" fill="#8fa8cf"${a(2, .8 + i * .25)}/><text class="f lb" x="${t[0]}" y="${t[1] - 20}"${a(2, 1 + i * .25)}>${t[2]}</text>`).join('')}
<g class="f"${a(0, .3)}>${fig(960, 1000, 1.3, '#cfd7e6')}</g>
<circle class="f" cx="960" cy="800" r="46" fill="url(#s3d)"${a(0, 1.4)}/>
</g>
</svg>
<p class="sm bl a0"${a(0, 2)}>Ми усвідомлюємо свої бажання…</p>
<p class="sm bl a1"${a(2, 2)}>…але не завжди розуміємо їхні причини</p>
<p class="t" style="top:330px;font-size:76px"${a(3)}>Свобода починається там, де ми розуміємо, чому хочемо</p>`);
}});
