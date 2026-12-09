/* Слайд 4 · Лібет. Кроки: лабораторія й рука → активність мозку + мітка підготовки → мітка усвідомлення → рух і застереження */
Deck.scene(4, { beats: 4, mount(el) {
  const { p, a, rng } = Deck, rnd = rng(5), R = Math.round;
  const N = Array.from({ length: 26 }, () => { const t = rnd() * 6.283, r = Math.sqrt(rnd()); return [R(700 + Math.cos(t) * r * 330), R(300 + Math.sin(t) * r * 150)]; });
  let e = ''; N.forEach((u, i) => N.forEach((v, j) => { if (j > i && Math.hypot(u[0] - v[0], u[1] - v[1]) < 170) e += `M${u}L${v}`; }));
  const eeg = [];
  for (let x = 200; x <= 1720; x += 14) {
    const o = x < 640 ? 0 : x < 1100 ? 80 * ((x - 640) / 460) ** 2 : x < 1180 ? 80 : x < 1300 ? 80 * (1 - (x - 1180) / 120) : 0;
    eeg.push(`${x},${R(580 - o + (rnd() - .5) * 14)}`);
  }
  let tk = ''; for (let x = 200; x <= 1700; x += 100) tk += `M${x} 772V788`;
  const mk = (x, c, b, dl, txt, col) => p(`M${x} 540V780`, 'mk ' + c, b, dl) + `<text class="f lb" x="${x}" y="835" fill="${col}"${a(b, dl + .8)}>${txt}</text>`;
  el.insertAdjacentHTML('beforeend', `
<style>
#s4 .ed{stroke:var(--blue);stroke-opacity:.5;stroke-width:1.4}
#s4 .nd{fill:#26354d;transition:fill 1s ease}
#s4.b1 .nd{fill:#8fa8cf}
#s4 .eg{stroke:#8fa8cf;stroke-width:2.2;stroke-linejoin:round;transition-duration:3.6s}
#s4 .ax{stroke:#4a5160;stroke-width:2}
#s4 .mb{stroke:var(--blue);stroke-width:3}#s4 .ma{stroke:var(--amber);stroke-width:3}#s4 .mw{stroke:#e9eef6;stroke-width:3}
#s4 .br{stroke:var(--amber2);stroke-width:2}
#s4 .nv{stroke:var(--amber);stroke-width:3}
#s4 .lb{font:400 26px var(--ui);text-anchor:middle}
#s4 .idx{transform-origin:-36px 10px;transition:transform .5s ease-in-out}
#s4.b3 .idx{transform:rotate(-26deg);transition-delay:1.7s}
</style>
<svg class="bg" viewBox="0 0 1920 1080" aria-hidden="true">
<defs><pattern id="s4p" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="#fff" stroke-opacity=".035"/></pattern></defs>
<rect width="1920" height="1080" fill="url(#s4p)"/>
<ellipse class="f" cx="700" cy="300" rx="380" ry="170" fill="none" stroke="#2a3345" stroke-width="2"${a(0)}/>
${p(e, 'ed', 1)}
${N.map((u, i) => `<circle class="nd" cx="${u[0]}" cy="${u[1]}" r="6" style="transition-delay:${(i * .07).toFixed(2)}s"/>`).join('')}
<g class="f"${a(0, .4)} transform="translate(1560 330)" fill="#0b0d11" stroke="#8b93a1" stroke-width="1.5">
<rect x="-52" y="-2" width="108" height="100" rx="28"/><rect x="-22" y="-102" width="24" height="112" rx="12"/><rect x="4" y="-92" width="24" height="102" rx="12"/><rect x="30" y="-72" width="24" height="82" rx="12"/>
<rect x="-78" y="20" width="24" height="70" rx="12" transform="rotate(-40 -66 55)"/><g class="idx"><rect x="-48" y="-90" width="24" height="100" rx="12"/></g></g>
<text class="f lb" x="1560" y="480" fill="#7f8896"${a(0, 1)}>спонтанний рух пальцем</text>
${p('M1030 310C1200 280 1340 380 1480 320', 'nv', 3)}
${p('M200 780H1720', 'ax', 0, .3)}
<path class="f" d="${tk}" stroke="#4a5160" stroke-width="2"${a(0, .8)}/>
${p('M' + eeg.join('L'), 'eg', 1, .6)}
${mk(640, 'mb', 1, 2, 'підготовка руху', '#8fa8cf')}
${mk(1100, 'ma', 2, 0, 'усвідомлене бажання', '#ffa62b')}
${mk(1500, 'mw', 3, 1.8, 'рух', '#e9eef6')}
${p('M640 700H1100M640 690V710M1100 690V710', 'br', 2, .9)}
<text class="f lb" x="870" y="680" fill="#e8b36a"${a(2, 1.8)}>ще до усвідомлення</text>
</svg>
<p class="sm" style="top:925px;color:var(--mute)"${a(3, 3)}>Експеримент не довів, що свободи волі не існує</p>`);
}});
