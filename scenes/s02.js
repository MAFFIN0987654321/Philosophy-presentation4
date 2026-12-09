/* Слайд 2 · Що таке свобода волі? Кроки: людина → детермінізм → свобода волі → питання */
Deck.scene(2, { beats: 4, mount(el) {
  const { p, a, fig } = Deck;
  const ch = [[170,560],[340,500],[510,610],[670,540],[800,650],[890,725]];
  const fan = [[1260,430],[1430,520],[1610,650],[1500,330],[1720,480]];
  el.insertAdjacentHTML('beforeend', `
<style>
#s2 .cr{stroke:var(--blue);stroke-width:4;stroke-linejoin:round}
#s2 .fr{stroke:var(--amber);stroke-width:4}
#s2 .lbl{font:600 62px var(--display);letter-spacing:.04em;text-anchor:middle}
#s2 .cp{font:400 26px var(--ui);fill:var(--mute);text-anchor:middle}
#s2.b1 .a0{opacity:0}
#s2.b3 .cap{opacity:0}
</style>
<svg class="bg" viewBox="0 0 1920 1080" aria-hidden="true">
<defs><radialGradient id="s2g"><stop offset="0" stop-color="#ffa62b" stop-opacity=".16"/><stop offset="1" stop-color="#ffa62b" stop-opacity="0"/></radialGradient></defs>
<circle class="f" cx="960" cy="800" r="400" fill="url(#s2g)"${a(0)}/>
${p('M'+ch.map(c => c.join(' ')).join('L'), 'cr', 1)}
${ch.map((c, i) => `<circle class="f" cx="${c[0]}" cy="${c[1]}" r="9" fill="#4f7cbf"${a(1, .25 + i * .28)}/>`).join('')}
<text class="f lbl" x="480" y="330" fill="#8fa8cf"${a(1, .2)}>ДЕТЕРМІНІЗМ</text>
<text class="f cp" x="480" y="378"${a(1, 1)}>причини → наслідки</text>
${fan.map((e, i) => p(`M1020 760Q${1020 + (e[0] - 1020) * .35} ${e[1] + 160} ${e[0]} ${e[1]}`, 'fr', 2, i * .22)).join('')}
${fan.map((e, i) => `<circle class="f" cx="${e[0]}" cy="${e[1]}" r="10" fill="#090a0d" stroke="#ffa62b" stroke-width="3"${a(2, 1 + i * .22)}/>`).join('')}
<text class="f lbl" x="1440" y="250" fill="#ffa62b"${a(2, .2)}>СВОБОДА ВОЛІ</text>
<text class="f cp" x="1440" y="298"${a(2, 1)}>різні можливості</text>
<g class="f"${a(0, .3)}>${fig(960, 1010, 1, '#cfd7e6')}</g>
</svg>
<p class="sm a0" style="top:210px"${a(0, 1.6)}>Зазвичай ми вважаємо себе авторами власних рішень</p>
<p class="t" style="top:56px;font-size:64px"${a(3)}>Якщо все має причину — чи залишається місце для справжнього вибору?</p>`);
}});
